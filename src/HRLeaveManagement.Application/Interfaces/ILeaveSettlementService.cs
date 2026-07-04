using HRLeaveManagement.Application.DTOs.LeaveSettlement;

namespace HRLeaveManagement.Application.Interfaces;

public interface ILeaveSettlementService
{
    Task<List<LeaveSettlementDto>> GetAllAsync();

    Task<LeaveSettlementDto> CreateAsync(CreateLeaveSettlementDto dto);
}