using System.Text.Json;

public class RecaptchaService
{
    private readonly IConfiguration _configuration;
    private readonly string _secretKey;

    public RecaptchaService(IConfiguration configuration)
    {
        _configuration = configuration;
        _secretKey = _configuration["Recaptcha:SecretKey"];
    }

    public async Task<bool> VerifyCaptchaAsync(string captchaResponse)
{
    if (string.IsNullOrEmpty(captchaResponse))
    {
        Console.WriteLine("Captcha response is null or empty.");
        return false;
    }

    try
    {
        var client = new HttpClient();
        client.DefaultRequestHeaders.Add("User-Agent", "RecaptchaValidator/1.0");

        var url = "https://www.google.com/recaptcha/api/siteverify";
        var response = await client.PostAsync(url, new FormUrlEncodedContent(new[]
        {
            new KeyValuePair<string, string>("secret", _secretKey),
            new KeyValuePair<string, string>("response", captchaResponse)
        }));

        var jsonResponse = await response.Content.ReadAsStringAsync();
      var recaptchaResult = JsonSerializer.Deserialize<RecaptchaResponse>(jsonResponse, new JsonSerializerOptions
{
    PropertyNameCaseInsensitive = true
}); //to było potrzbne zeby działało


var jsonString = JsonSerializer.Serialize(recaptchaResult, new JsonSerializerOptions { WriteIndented = true });

        if (recaptchaResult?.Success != true)
        {
            // Wydrukowanie pełnych błędów w odpowiedzi
            if (recaptchaResult?.ErrorCodes != null && recaptchaResult.ErrorCodes.Count > 0)
            {
                Console.WriteLine($"Recaptcha failed. Errors: {string.Join(", ", recaptchaResult.ErrorCodes)}");
            }
            else
            {
                Console.WriteLine("Recaptcha failed without specific errors.");
            }
            return false;
        }

        return true;
    }
    catch (Exception ex)
    {
        Console.WriteLine($"An error occurred while verifying recaptcha: {ex.Message}");
        return false;
    }
}
}

public class RecaptchaResponse
{
    public bool Success { get; set; }
    public List<string> ErrorCodes { get; set; }
}
