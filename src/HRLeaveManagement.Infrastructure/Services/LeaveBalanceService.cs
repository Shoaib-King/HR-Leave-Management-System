using HRLeaveManagement.Application.DTOs.LeaveBalance;
using HRLeaveManagement.Application.Interfaces;
using HRLeaveManagement.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace HRLeaveManagement.Infrastructure.Services;

public class LeaveBalanceService : ILeaveBalanceService
{
    private readonly ApplicationDbContext _context;

    public LeaveBalanceService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<LeaveBalanceDto>> GetAllAsync()
    {
        return await _context.LeaveBalances
            .Include(x => x.Employee)
            .Include(x => x.LeaveType)
            .Select(x => new LeaveBalanceDto
            {
                EmployeeId = x.EmployeeId,
                EmployeeName = x.Employee.Name,
                LeaveTypeId = x.LeaveTypeId,
                LeaveTypeName = x.LeaveType.Name,
                Balance = x.Balance
            })
            .ToListAsync();
    }

    public async Task<List<LeaveBalanceDto>> GetByEmployeeAsync(int employeeId)
    {
        return await _context.LeaveBalances
            .Include(x => x.Employee)
            .Include(x => x.LeaveType)
            .Where(x => x.EmployeeId == employeeId)
            .Select(x => new LeaveBalanceDto
            {
                EmployeeId = x.EmployeeId,
                EmployeeName = x.Employee.Name,
                LeaveTypeId = x.LeaveTypeId,
                LeaveTypeName = x.LeaveType.Name,
                Balance = x.Balance
            })
            .ToListAsync();
    }
}
