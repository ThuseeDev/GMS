namespace GMS.Reconciliation.Application.Models;
public class ServicebusSettings
{
    public string ConnectionString { get; set; } = string.Empty;
    public string QueueOrTopicName { get; set; } = string.Empty;
}
