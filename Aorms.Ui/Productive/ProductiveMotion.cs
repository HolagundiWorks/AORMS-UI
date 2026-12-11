// SPDX-License-Identifier: MIT
using Windows.UI.ViewManagement;

namespace Aorms.Ui.Productive;

/// <summary>Apply only to custom transitions; leave WinUI control motion alone.</summary>
public static class ProductiveMotion
{
    /// <summary>When this returns zero, apply the final UI state without animating.</summary>
    public static TimeSpan EffectiveDuration(TimeSpan duration)
    {
        if (duration <= TimeSpan.Zero)
            return TimeSpan.Zero;
        try
        {
            return new UISettings().AnimationsEnabled ? duration : TimeSpan.Zero;
        }
        catch (System.Runtime.InteropServices.COMException)
        {
            return TimeSpan.Zero;
        }
    }
}
