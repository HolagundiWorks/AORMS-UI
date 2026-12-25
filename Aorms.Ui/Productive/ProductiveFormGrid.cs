// SPDX-License-Identifier: MIT
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using Windows.Foundation;

namespace Aorms.Ui.Productive;

/// <summary>
/// An opt-in form panel for visible native field controls. Fields fill a row below
/// 672 DIPs and share a row in pairs above it. The logical order never changes.
/// Place it in a horizontally constrained viewport; the page owns vertical scrolling.
/// </summary>
public sealed class ProductiveFormGrid : Panel
{
    protected override Size MeasureOverride(Size availableSize)
    {
        // A horizontal StackPanel can supply infinity; use a compact size until a
        // viewport constrains us, rather than passing infinity into the layout.
        var width = double.IsPositiveInfinity(availableSize.Width) ? 320 : availableSize.Width;
        var height = LayoutFields(width, measure: true);
        return new Size(width, height);
    }

    protected override Size ArrangeOverride(Size finalSize)
    {
        LayoutFields(finalSize.Width, measure: false);
        return finalSize;
    }

    private double LayoutFields(double width, bool measure)
    {
        var grid = ContentGridMetrics.ForWidth(width);
        var perRow = grid.Columns == 4 ? 1 : 2;
        var margin = Math.Min(width / 2, grid.Margin);
        var fieldWidth = Math.Max(0, (width - 2 * margin - (perRow - 1) * grid.Gutter) / perRow);
        double x = margin, y = 0, rowHeight = 0;
        int column = 0;
        bool any = false;
        foreach (var child in Children)
        {
            if (child.Visibility == Visibility.Collapsed)
                continue;
            if (column == perRow)
            {
                y += rowHeight + ProductiveMetrics.FieldGap;
                x = margin;
                rowHeight = 0;
                column = 0;
            }
            if (measure)
                child.Measure(new Size(fieldWidth, double.PositiveInfinity));
            else
                child.Arrange(new Rect(x, y, fieldWidth, child.DesiredSize.Height));
            rowHeight = Math.Max(rowHeight, child.DesiredSize.Height);
            x += fieldWidth + grid.Gutter;
            column++;
            any = true;
        }
        return any ? y + rowHeight : 0;
    }
}
