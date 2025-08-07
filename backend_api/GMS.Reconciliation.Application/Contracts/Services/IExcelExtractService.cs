namespace GMS.Reconciliation.Application.Contracts.Services;
public interface IExcelExtractService
{
    Task ExtractTableColumnData(string keyColumnName, string displayColumnName);
}
