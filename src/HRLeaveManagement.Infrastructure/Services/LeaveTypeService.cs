using HRLeaveManagement.Application.DTOs.LeaveType;
using HRLeaveManagement.Application.Interfaces;
using HRLeaveManagement.Application.Mappings;
using HRLeaveManagement.Domain.Entities;
using HRLeaveManagement.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace HRLeaveManagement.Infrastructure.Services;

public class LeaveTypeService : ILeaveTypeService
{
    private readonly ApplicationDbContext _context;

    public LeaveTypeService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<LeaveTypeDto>> GetAllAsync()
    {
        return await _context.LeaveTypes
            .Select(x => new LeaveTypeDto
            {
                Id = x.Id,
                Name = x.Name,
                DefaultBalance = x.DefaultBalance,
                IsAccrued = x.IsAccrued,
                AccrualRate = x.AccrualRate
            })
            .ToListAsync();
    }

    public async Task<LeaveTypeDto?> GetByIdAsync(int id)
    {
        return await _context.LeaveTypes
            .Where(x => x.Id == id)
            .Select(x => new LeaveTypeDto
            {
                Id = x.Id,
                Name = x.Name,
                DefaultBalance = x.DefaultBalance,
                IsAccrued = x.IsAccrued,
                AccrualRate = x.AccrualRate
            })
            .FirstOrDefaultAsync();
    }

    public async Task<LeaveTypeDto> CreateAsync(CreateLeaveTypeDto dto)
    {
        var leaveType = new LeaveType
        {
            Name = dto.Name,
            DefaultBalance = dto.DefaultBalance,
            IsAccrued = dto.IsAccrued,
            AccrualRate = dto.AccrualRate ?? 0
        };

        _context.LeaveTypes.Add(leaveType);

        await _context.SaveChangesAsync();

        return leaveType.ToDto();
    }

    public async Task<LeaveTypeDto?> UpdateAsync(UpdateLeaveTypeDto dto)
    {
        var leaveType = await _context.LeaveTypes.FindAsync(dto.Id);

        if (leaveType == null)
            return null;

        leaveType.Name = dto.Name;
        leaveType.DefaultBalance = dto.DefaultBalance;
        leaveType.IsAccrued = dto.IsAccrued;
        leaveType.AccrualRate = dto.AccrualRate ?? 0;

        await _context.SaveChangesAsync();

        return leaveType.ToDto();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var leaveType = await _context.LeaveTypes.FindAsync(id);

        if (leaveType == null)
            return false;

        _context.LeaveTypes.Remove(leaveType);

        await _context.SaveChangesAsync();

        return true;
    }
}