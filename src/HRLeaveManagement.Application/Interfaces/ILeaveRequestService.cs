using HRLeaveManagement.Application.DTOs.LeaveRequest;

namespace HRLeaveManagement.Application.Interfaces;

public interface ILeaveRequestService
{
    Task<List<LeaveRequestDto>> GetAllAsync();

    Task<LeaveRequestDto?> GetByIdAsync(int id);

    Task<LeaveRequestDto> CreateAsync(CreateLeaveRequestDto dto);

    Task<bool> UpdateAsync(UpdateLeaveRequestDto dto);

    Task<bool> DeleteAsync(int id);

    Task<bool> ApproveAsync(int id);

    Task<bool> RejectAsync(int id, string rejectReason);
}