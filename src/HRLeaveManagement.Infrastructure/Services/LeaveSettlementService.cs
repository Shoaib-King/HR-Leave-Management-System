using HRLeaveManagement.Application.DTOs.LeaveSettlement;
using HRLeaveManagement.Application.Interfaces;
using HRLeaveManagement.Application.Mappings;
using HRLeaveManagement.Domain.Entities;
using HRLeaveManagement.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace HRLeaveManagement.Infrastructure.Services;

public class LeaveSettlementService : ILeaveSettlementService
{
    private readonly ApplicationDbContext _context;

    public LeaveSettlementService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<LeaveSettlementDto>> GetAllAsync()
    {
        return await _context.LeaveSettlements
            .Select(x => new LeaveSettlementDto
            {
                Id = x.Id,
                EmployeeId = x.EmployeeId,
                LeaveTypeId = x.LeaveTypeId,
                Adjustment = x.Adjustment,
                Remarks = x.Remarks,
                CreatedDate = x.CreatedDate
            })
            .ToListAsync();
    }

    public async Task<LeaveSettlementDto> CreateAsync(CreateLeaveSettlementDto dto)
    {
        var balance = await _context.LeaveBalances.FirstOrDefaultAsync(x =>
            x.EmployeeId == dto.EmployeeId &&
            x.LeaveTypeId == dto.LeaveTypeId);

        if (balance == null)
            throw new InvalidOperationException("Leave balance not found.");

        var settlement = new LeaveSettlement
        {
            EmployeeId = dto.EmployeeId,
            LeaveTypeId = dto.LeaveTypeId,
            Adjustment = dto.Adjustment,
            Remarks = dto.Remarks,
            CreatedDate = DateTime.Now
        };

        balance.Balance += dto.Adjustment;

        _context.LeaveSettlements.Add(settlement);
        await _context.SaveChangesAsync();

        return settlement.ToDto();
    }
}
