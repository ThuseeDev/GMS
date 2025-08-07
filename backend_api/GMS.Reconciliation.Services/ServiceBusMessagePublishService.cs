using System.Text;
using System.Text.Json;
using Azure.Messaging.ServiceBus;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Application.Models;

namespace GMS.Reconciliation.Services;
public class ServiceBusMessagePublishService : IMessageService
{
    private readonly string _connectionString;
    private readonly string _queueOrTopicName;

    public ServiceBusMessagePublishService(string connectionString, string queueOrTopicName)
    {
        this._connectionString = connectionString;
        this._queueOrTopicName = queueOrTopicName;
    }
    public async Task SendMessageAsync(GMSServiceBusMessage message)
    {
        ServiceBusClient client = new ServiceBusClient(this._connectionString);
        ServiceBusSender sender = client.CreateSender(this._queueOrTopicName);

        try
        {
            string messageBody = JsonSerializer.Serialize(message);
            var servicebusMessage = new ServiceBusMessage(Encoding.UTF8.GetBytes(messageBody))
            {
                ContentType = "application/json",
                Subject = "GMSReconciliationRequestMessage"
            };

            servicebusMessage.ApplicationProperties.Add("Source", "GMSReconciliation");
            servicebusMessage.ApplicationProperties.Add("Priority", "High");

            await sender.SendMessageAsync(servicebusMessage);
        }
        catch (Exception ex) 
        {

        }
        finally
        {
            await sender.DisposeAsync();
        }
    }
}
