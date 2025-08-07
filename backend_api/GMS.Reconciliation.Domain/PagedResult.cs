namespace GMS.Reconciliation.Domain;
public class PagedResult<T> where T : class
{
    public int PageNumber { get; set; }
    public int PageSize { get; set; }
    public int TotalRecords { get; set; }
    public int TotalPages => (int)Math.Ceiling((decimal)TotalRecords / PageSize);
    public List<T> Data { get; set; } = [];
}
