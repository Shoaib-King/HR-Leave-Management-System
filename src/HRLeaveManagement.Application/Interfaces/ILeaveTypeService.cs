using HRLeaveManagement.Application.DTOs.LeaveType;

namespace HRLeaveManagement.Application.Interfaces;

public interface ILeaveTypeService
{
    Task<List<LeaveTypeDto>> GetAllAsync();
    Task<LeaveTypeDto?> GetByIdAsync(int id);
    Task<LeaveTypeDto> CreateAsync(CreateLeaveTypeDto dto);
    Task<LeaveTypeDto?> UpdateAsync(UpdateLeaveTypeDto dto);
    Task<bool> DeleteAsync(int id);
}