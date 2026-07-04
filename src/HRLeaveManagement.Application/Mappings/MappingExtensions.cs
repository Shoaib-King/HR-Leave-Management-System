using HRLeaveManagement.Application.DTOs.LeaveBalance;
using HRLeaveManagement.Application.DTOs.LeaveRequest;
using HRLeaveManagement.Application.DTOs.LeaveSettlement;
using HRLeaveManagement.Application.DTOs.LeaveType;
using HRLeaveManagement.Domain.Entities;

namespace HRLeaveManagement.Application.Mappings;

public static class MappingExtensions
{
    public static LeaveTypeDto ToDto(this LeaveType entity)
    {
        return new LeaveTypeDto
        {
            Id = entity.Id,
            Name = entity.Name,
            DefaultBalance = entity.DefaultBalance,
            IsAccrued = entity.IsAccrued,
            AccrualRate = entity.AccrualRate
        };
    }

    public static LeaveRequestDto ToDto(this LeaveRequest entity)
    {
        return new LeaveRequestDto
        {
            Id = entity.Id,
            EmployeeId = entity.EmployeeId,
            EmployeeName = entity.Employee?.Name ?? string.Empty,
            LeaveTypeId = entity.LeaveTypeId,
            LeaveTypeName = entity.LeaveType?.Name ?? string.Empty,
            StartDate = entity.StartDate,
            EndDate = entity.EndDate,
            DaysRequested = entity.DaysRequested,
            Reason = entity.Reason,
            Status = entity.Status,
            RejectReason = entity.RejectReason
        };
    }

    public static LeaveBalanceDto ToDto(this LeaveBalance entity)
    {
        return new LeaveBalanceDto
        {
            EmployeeId = entity.EmployeeId,
            EmployeeName = entity.Employee?.Name ?? string.Empty,
            LeaveTypeId = entity.LeaveTypeId,
            LeaveTypeName = entity.LeaveType?.Name ?? string.Empty,
            Balance = entity.Balance
        };
    }

    public static LeaveSettlementDto ToDto(this LeaveSettlement entity)
    {
        return new LeaveSettlementDto
        {
            Id = entity.Id,
            EmployeeId = entity.EmployeeId,
            LeaveTypeId = entity.LeaveTypeId,
            Adjustment = entity.Adjustment,
            Remarks = entity.Remarks,
            CreatedDate = entity.CreatedDate
        };
    }
}