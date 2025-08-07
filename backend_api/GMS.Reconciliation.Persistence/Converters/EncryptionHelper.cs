using System.Security.Cryptography;
using System.Text;

namespace GMS.Reconciliation.Services;
public static class EncryptionHelper
{
    public static string _encryptionKey = string.Empty;
    public static string _iv = string.Empty;

    public static void Initialize(string key, string iv)
    {
        _encryptionKey = key;
        _iv = iv;
    }

    public static string Decrypt(string cypherText)
    {
        if (string.IsNullOrEmpty(cypherText))
            return cypherText;

        using var aes = Aes.Create();
        aes.Padding = PaddingMode.PKCS7;
        aes.Key = Encoding.UTF8.GetBytes(_encryptionKey);
        aes.IV = Encoding.UTF8.GetBytes(_iv);

        var decryptor = aes.CreateDecryptor(aes.Key, aes.IV);
        using var ms = new MemoryStream(Convert.FromBase64String(cypherText));
        using var cs = new CryptoStream(ms, decryptor, CryptoStreamMode.Read);
        using var reader = new StreamReader(cs);
        return reader.ReadToEnd();
    }

    public static string Encrypt(string plainText)
    {
        if (string.IsNullOrEmpty(plainText))
            return plainText;

        using var aes = Aes.Create();
        aes.Padding = PaddingMode.PKCS7;
        aes.Key = Encoding.UTF8.GetBytes(_encryptionKey);
        aes.IV = Encoding.UTF8.GetBytes(_iv);

        using var encryptor = aes.CreateEncryptor(aes.Key, aes.IV);
        using var ms = new MemoryStream();
        using (var cs = new CryptoStream(ms, encryptor, CryptoStreamMode.Write))
        using (var writer = new StreamWriter(cs)) 
        { 
            writer.Write(plainText);
        }

        return Convert.ToBase64String(ms.ToArray()); 
    }
}
