using HRLeaveManagement.Application.DTOs.LeaveBalance;

namespace HRLeaveManagement.Application.Interfaces;

public interface ILeaveBalanceService
{
    Task<List<LeaveBalanceDto>> GetAllAsync();

    Task<List<LeaveBalanceDto>> GetByEmployeeAsync(int employeeId);
}