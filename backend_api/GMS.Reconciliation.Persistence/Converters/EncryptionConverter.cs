using GMS.Reconciliation.Services;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace GMS.Reconciliation.Persistence.Converters;
public class EncryptionConverter : ValueConverter<string, string>
{
    public EncryptionConverter()
        : base(
            v => (v == null || v == string.Empty)  ? null : EncryptionHelper.Encrypt(v), 
            v => (v == null || v == string.Empty) ? null : EncryptionHelper.Decrypt(v)) 
    { }
}
