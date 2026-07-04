namespace HRLeaveManagement.Application.DTOs.LeaveType;

public class UpdateLeaveTypeDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal DefaultBalance { get; set; }
    public bool IsAccrued { get; set; }
    public decimal? AccrualRate { get; set; }
}