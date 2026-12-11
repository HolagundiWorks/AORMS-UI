using Microsoft.UI.Xaml.Media;

namespace Aorms.Ui;

public static class SuiteFonts
{
    public const string NamesFamily = "IBM Plex Sans";
    public const string DisplayFamily = "IBM Plex Sans";

    /// <summary>For the names of the apps and the suite.</summary>
    public static FontFamily Names { get; } = Build(NamesFamily, "IBMPlexSans", "Segoe UI Variable Display, Segoe UI");

    /// <summary>For large display text.</summary>
    public static FontFamily Display { get; } = Build(DisplayFamily, "IBMPlexSans", "Segoe UI Variable, Segoe UI");

    static FontFamily Build(string family, string filePrefix, string fallback)
    {
        string? file = null;
        try
        {
            var folder = Path.Combine(AppContext.BaseDirectory, "Assets", "Fonts");
            if (Directory.Exists(folder))
            {
                file = Directory.EnumerateFiles(folder, filePrefix + "*")
                    .Where(f => f.EndsWith(".otf", StringComparison.OrdinalIgnoreCase) || f.EndsWith(".ttf", StringComparison.OrdinalIgnoreCase))
                    .OrderBy(f => f.Contains("Regular", StringComparison.OrdinalIgnoreCase) ? 0 : 1)
                    .FirstOrDefault();
            }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
        }

        return new FontFamily(file != null
            ? $"ms-appx:///Assets/Fonts/{Path.GetFileName(file)}#{family}, {family}, {fallback}"
            : $"{family}, {fallback}");
    }
}
