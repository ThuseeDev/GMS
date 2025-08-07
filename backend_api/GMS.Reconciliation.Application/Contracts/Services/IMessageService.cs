using GMS.Reconciliation.Application.Models;

namespace GMS.Reconciliation.Application.Contracts.Services;
public interface IMessageService
{
    Task SendMessageAsync(GMSServiceBusMessage message);
}
