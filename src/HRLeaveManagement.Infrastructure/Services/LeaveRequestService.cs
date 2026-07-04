using HRLeaveManagement.Application.DTOs.LeaveRequest;
using HRLeaveManagement.Application.Interfaces;
using HRLeaveManagement.Application.Mappings;
using HRLeaveManagement.Domain.Entities;
using HRLeaveManagement.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace HRLeaveManagement.Infrastructure.Services;

public class LeaveRequestService : ILeaveRequestService
{
    private readonly ApplicationDbContext _context;

    public LeaveRequestService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<LeaveRequestDto>> GetAllAsync()
    {
        return await _context.LeaveRequests
            .Include(x => x.Employee)
            .Include(x => x.LeaveType)
            .Select(x => new LeaveRequestDto
            {
                Id = x.Id,
                EmployeeId = x.EmployeeId,
                EmployeeName = x.Employee.Name,
                LeaveTypeId = x.LeaveTypeId,
                LeaveTypeName = x.LeaveType.Name,
                StartDate = x.StartDate,
                EndDate = x.EndDate,
                DaysRequested = x.DaysRequested,
                Reason = x.Reason,
                Status = x.Status,
                RejectReason = x.RejectReason
            })
            .ToListAsync();
    }

    public async Task<LeaveRequestDto?> GetByIdAsync(int id)
    {
        return await _context.LeaveRequests
            .Include(x => x.Employee)
            .Include(x => x.LeaveType)
            .Where(x => x.Id == id)
            .Select(x => new LeaveRequestDto
            {
                Id = x.Id,
                EmployeeId = x.EmployeeId,
                EmployeeName = x.Employee.Name,
                LeaveTypeId = x.LeaveTypeId,
                LeaveTypeName = x.LeaveType.Name,
                StartDate = x.StartDate,
                EndDate = x.EndDate,
                DaysRequested = x.DaysRequested,
                Reason = x.Reason,
                Status = x.Status,
                RejectReason = x.RejectReason
            })
            .FirstOrDefaultAsync();
    }

    public async Task<LeaveRequestDto> CreateAsync(CreateLeaveRequestDto dto)
    {
        ValidateDateRange(dto.StartDate, dto.EndDate);

        await ValidateNoOverlapAsync(dto.EmployeeId, dto.StartDate, dto.EndDate);

        var daysRequested = CalculateDaysRequested(dto.StartDate, dto.EndDate);

        await ValidateSufficientBalanceAsync(dto.EmployeeId, dto.LeaveTypeId, daysRequested);

        var leaveRequest = new LeaveRequest
        {
            EmployeeId = dto.EmployeeId,
            LeaveTypeId = dto.LeaveTypeId,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate,
            DaysRequested = daysRequested,
            Reason = dto.Reason,
            Status = "Pending"
        };

        _context.LeaveRequests.Add(leaveRequest);
        await _context.SaveChangesAsync();

        return await GetByIdAsync(leaveRequest.Id)
            ?? leaveRequest.ToDto();
    }

    public async Task<bool> UpdateAsync(UpdateLeaveRequestDto dto)
    {
        var leaveRequest = await _context.LeaveRequests.FindAsync(dto.Id);

        if (leaveRequest == null)
            return false;

        if (leaveRequest.Status != "Pending")
            throw new InvalidOperationException("Only pending leave requests can be updated.");

        ValidateDateRange(dto.StartDate, dto.EndDate);

        await ValidateNoOverlapAsync(
            leaveRequest.EmployeeId,
            dto.StartDate,
            dto.EndDate,
            dto.Id);

        var daysRequested = CalculateDaysRequested(dto.StartDate, dto.EndDate);

        await ValidateSufficientBalanceAsync(
            leaveRequest.EmployeeId,
            dto.LeaveTypeId,
            daysRequested);

        leaveRequest.LeaveTypeId = dto.LeaveTypeId;
        leaveRequest.StartDate = dto.StartDate;
        leaveRequest.EndDate = dto.EndDate;
        leaveRequest.DaysRequested = daysRequested;
        leaveRequest.Reason = dto.Reason;

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var leaveRequest = await _context.LeaveRequests.FindAsync(id);

        if (leaveRequest == null)
            return false;

        if (leaveRequest.Status == "Approved")
            throw new InvalidOperationException(
                "Approved leave requests cannot be deleted.");

        _context.LeaveRequests.Remove(leaveRequest);
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> ApproveAsync(int id)
    {
        var leaveRequest = await _context.LeaveRequests.FindAsync(id);

        if (leaveRequest == null)
            return false;

        if (leaveRequest.Status == "Approved")
            return true;

        if (leaveRequest.Status != "Pending")
            throw new InvalidOperationException("Only pending leave requests can be approved.");

        var balance = await _context.LeaveBalances.FirstOrDefaultAsync(x =>
            x.EmployeeId == leaveRequest.EmployeeId &&
            x.LeaveTypeId == leaveRequest.LeaveTypeId);

        if (balance == null)
            throw new InvalidOperationException("Leave balance not found.");

        if (balance.Balance < leaveRequest.DaysRequested)
            throw new InvalidOperationException("Insufficient leave balance.");

        balance.Balance -= leaveRequest.DaysRequested;
        leaveRequest.Status = "Approved";

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> RejectAsync(int id, string rejectReason)
    {
        var leaveRequest = await _context.LeaveRequests.FindAsync(id);

        if (leaveRequest == null)
            return false;

        if (leaveRequest.Status != "Pending")
            throw new InvalidOperationException("Only pending leave requests can be rejected.");

        leaveRequest.Status = "Rejected";
        leaveRequest.RejectReason = rejectReason;
        if (string.IsNullOrWhiteSpace(rejectReason))
            throw new InvalidOperationException(
                "Reject reason is required.");

        await _context.SaveChangesAsync();

        return true;
    }

    private static void ValidateDateRange(DateTime startDate, DateTime endDate)
    {
        if (startDate > endDate)
            throw new InvalidOperationException("Start date cannot be greater than end date.");
    }

    private static decimal CalculateDaysRequested(DateTime startDate, DateTime endDate)
    {
        return (decimal)(endDate.Date - startDate.Date).TotalDays + 1;
    }

    private async Task ValidateNoOverlapAsync(
        int employeeId,
        DateTime startDate,
        DateTime endDate,
        int? excludeRequestId = null)
    {
        var overlap = await _context.LeaveRequests.AnyAsync(x =>
            x.EmployeeId == employeeId &&
            x.Status == "Approved" &&
            (!excludeRequestId.HasValue || x.Id != excludeRequestId.Value) &&
            startDate <= x.EndDate &&
            endDate >= x.StartDate);

        if (overlap)
            throw new InvalidOperationException("Leave request overlaps with an existing approved leave.");
    }

    private async Task ValidateSufficientBalanceAsync(
        int employeeId,
        int leaveTypeId,
        decimal daysRequested)
    {
        var balance = await _context.LeaveBalances.FirstOrDefaultAsync(x =>
            x.EmployeeId == employeeId &&
            x.LeaveTypeId == leaveTypeId);

        if (balance == null)
            throw new InvalidOperationException("Leave balance not found.");

        if (balance.Balance < daysRequested)
            throw new InvalidOperationException("Insufficient leave balance.");
    }
}
