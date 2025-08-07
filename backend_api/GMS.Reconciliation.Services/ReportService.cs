using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;
using GMS.Reconciliation.Application.Common;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.Common.Enums;

namespace GMS.Reconciliation.Services;
public class ReportService : IReportService
{
    public MemoryStream GenerateReport(ReconciliationRequest reconciliationRequest, List<ComparisonResult> resultList)
    {
        var stream = new MemoryStream();

        using (WordprocessingDocument wordDocument = WordprocessingDocument.Create(stream, DocumentFormat.OpenXml.WordprocessingDocumentType.Document))
        {
            MainDocumentPart mainPart = wordDocument.AddMainDocumentPart();
            mainPart.Document = new DocumentFormat.OpenXml.Wordprocessing.Document(new Body());

            var body = mainPart.Document.Body;
            var titleParagraph = CreateParagraph("GMS Reconciliation Report", "40", "060270");
            body!.AppendChild(titleParagraph);

            var itemsParagraph = new Paragraph();
            var paragraphProperties = new ParagraphProperties(
                new Tabs(
                    new TabStop() { Val = TabStopValues.Left, Position = 2400 },
                    new TabStop() { Val = TabStopValues.Left, Position = 4800 }
                )
            );

            itemsParagraph.Append(
                CreateRun("Report Id: ", "25", "000000"),
                CreateRun(reconciliationRequest.Id.ToString(), "25", "2E28B8"),
                CreateTab(),
                CreateTab(),
                CreateRun($"Employee Email: ", "25", "000000"),
                CreateRun(reconciliationRequest.EmployeeEmail.ToString(), "25", "2E28B8")
            );
            body.AppendChild(itemsParagraph);

            body.AppendChild(
                new Paragraph(
                    CreateRun($"Time Period: ", "25", "000000"),
                    CreateRun($" From {reconciliationRequest.DateFrom!.Value.ToString("MMM-dd-yyyy")} To {reconciliationRequest.DateTo!.Value.ToString("MMM-dd-yyyy")}", "25", "2E28B8")));

            var table = new Table();
            var tableProperties =
                new TableProperties(
                    new TableBorders(
                        new TopBorder { Val = BorderValues.Single, Size = 4 },
                        new BottomBorder { Val = BorderValues.Single, Size = 4 },
                        new LeftBorder { Val = BorderValues.Single, Size = 4 },
                        new RightBorder { Val = BorderValues.Single, Size = 4 },
                        new InsideHorizontalBorder { Val = BorderValues.Single, Size = 4 },
                        new InsideVerticalBorder { Val = BorderValues.Single, Size = 4 }
                    ),
                    new TableCellMarginDefault(
                        new TopMargin { Width = "100", Type = TableWidthUnitValues.Dxa },
                        new BottomMargin { Width = "100", Type = TableWidthUnitValues.Dxa },
                        new LeftMargin { Width = "100", Type = TableWidthUnitValues.Dxa },
                        new RightMargin { Width = "100", Type = TableWidthUnitValues.Dxa }
                    )
                );

            table.AppendChild(tableProperties);

            var header = new TableRow();         
            var headerCellSecurityCode = CreateHeaderCell("Security Code");
            var headerCellIssuerName = CreateHeaderCell("Issuer Name");
            var headerCellConclusion = CreateHeaderCell("Conclusion");
            var headerCellAction = CreateHeaderCell("Action Required");

            header.Append(headerCellSecurityCode, headerCellIssuerName, headerCellConclusion, headerCellAction);
            table.Append(header);

            foreach (var result in resultList)
            {
                var tableRow = new TableRow();
                var conclusion = string.Empty;
                var actionRequired = string.Empty;
                var isRowSplit = false;

                switch (result.ConclusionId)
                {
                    case (int)ComparisonConclusion.Matching:
                        conclusion = GMSConstants.ReportMatching;
                        break;
                    case (int)ComparisonConclusion.MissingInGMS:
                        conclusion = string.Format(GMSConstants.ReportMissingInGMS, result.Remarks);
                        break;
                    case (int)ComparisonConclusion.MissingInCAS:
                        conclusion = GMSConstants.ReportMissingInCAS;
                        isRowSplit = true;
                        break;
                    default:
                        break;
                }

                switch (result.ActionRequiredId)
                {
                    case (int)ComparisonAction.NoAction:
                        actionRequired = GMSConstants.ReportNoAction;
                        break;
                    case (int)ComparisonAction.UpdateGMS:
                        actionRequired = GMSConstants.ReportUpdateGMS;
                        break;
                    case (int)ComparisonAction.UpdateDisposalGMS:
                        actionRequired = GMSConstants.ReportUpdateDisposalGMS;
                        break;
                    default:
                        break;
                }

                List<TableRow> mergedRows = new List<TableRow>();

                if (!isRowSplit)
                {
                    var tableCellKeyColumnValue = CreateCell(result.KeyColumnValue);
                    tableRow.Append(tableCellKeyColumnValue);

                    var tableCellDisplayColumnValue = CreateCell(result.DisplayColumnValue);
                    tableRow.Append(tableCellDisplayColumnValue);

                    var tableCellConclusion = CreateCell(conclusion);    
                    tableRow.Append(tableCellConclusion);

                    var tableCellActionRequired = CreateCellWithColor(actionRequired, SetActionRequiredColor(actionRequired));
                    tableRow.Append(tableCellActionRequired);
                }
                else
                {
                    var tableCellKeyColumnValue = CreateCellWithNoBorders(result.KeyColumnValue, false, true);
                    tableRow.Append(tableCellKeyColumnValue);

                    var tableCellDisplayColumnValue = CreateCellWithNoBorders(result.DisplayColumnValue, false, true);
                    tableRow.Append(tableCellDisplayColumnValue);

                    var tableCellConclusion = CreateCellWithNoBorders(conclusion, false, true);
                    tableRow.Append(tableCellConclusion);

                    var tableCellActionRequired = 
                        CreateCellWithColorNoBorders(
                            actionRequired, 
                            SetActionRequiredColor(actionRequired), false, true);
                    tableRow.Append(tableCellActionRequired);

                    TableRow rowPS1 = new TableRow();
                    rowPS1.Append(
                        CreateCellWithNoBorders(string.Empty, true, true),
                        CreateCellWithNoBorders(string.Empty, true, true),
                        CreateCellWithNoBorders(GMSConstants.ReportPossibleScenario1, true, true),
                        CreateCellWithColorNoBorders(
                            GMSConstants.ReportScenario1Action, 
                            SetActionRequiredColor(GMSConstants.ReportScenario1Action), true, true));
                    mergedRows.Add(rowPS1);

                    TableRow rowPS2 = new TableRow();
                    rowPS2.Append(
                        CreateCellWithNoBorders(string.Empty, true, true),
                        CreateCellWithNoBorders(string.Empty, true, true),
                        CreateCellWithNoBorders(GMSConstants.ReportPossibleScenario2, true, true),
                        CreateCellWithColorNoBorders(
                            GMSConstants.ReportScenario2Action, 
                            SetActionRequiredColor(GMSConstants.ReportScenario2Action), true, true)); 
                    mergedRows.Add(rowPS2);

                    TableRow rowPS3 = new TableRow();
                    rowPS3.Append(
                        CreateCellWithNoBorders(string.Empty, true, false),
                        CreateCellWithNoBorders(string.Empty, true, false),
                        CreateCellWithNoBorders(GMSConstants.ReportPossibleScenario3, true, false),
                        CreateCellWithColorNoBorders(
                            GMSConstants.ReportScenario3Action, 
                            SetActionRequiredColor(GMSConstants.ReportScenario3Action), true, false)); 
                    mergedRows.Add(rowPS3);
                }

                table.Append(tableRow);
                table.Append(mergedRows);
            }

            body.AppendChild(table);
            mainPart.Document.Save();
        }

        return stream;
    }

    private string SetActionRequiredColor(string text)
    {
        string? actionTextColor;
        switch (text)
        {
            case GMSConstants.ReportNoAction:
            case GMSConstants.ReportScenario3Action:
                actionTextColor = GMSConstants.ReportColorGreen;
                break;
            case GMSConstants.ReportIncorrectISIN:
            case GMSConstants.ReportScenario1Action:
            case GMSConstants.ReportScenario2Action:
                actionTextColor = GMSConstants.ReportColorAmber;
                break;
            case GMSConstants.ReportUpdateGMS:
                actionTextColor = GMSConstants.ReportColorRed;
                break;
            default:
                actionTextColor = GMSConstants.ReportColorBlack;
                break;
        }

        return actionTextColor;
    }

    private Paragraph CreateParagraph(string text, string fontSize, string color)
    {
        return new Paragraph(new Run(new Text(text))
        {
            RunProperties = new RunProperties(new Bold(), new FontSize() { Val = fontSize }, new Color() { Val = color })
        });
    }

    private Run CreateRun(string text, string fontSize, string color)
    {
        return new Run(new Text(text))
        {
            RunProperties = new RunProperties(new Bold(), new FontSize() { Val = fontSize }, new Color() { Val = color })
        };
    }

    private Run CreateTab()
    {
        return new Run(new TabChar());
    }

    private TableCell CreateCell(string text)
    {
        return new TableCell(
            new Paragraph(new Run(new Text(text)))
        );
    }

    private TableCell CreateCellWithNoBorders(string text, bool removeTop, bool removeBottom)
    {
        TableCell cell = new TableCell(
            new Paragraph(new Run(new Text(text)))
        );

        TableCellProperties prop = new TableCellProperties
        {
            TableCellBorders = new TableCellBorders
            (
                new TopBorder{ Val = removeTop ? BorderValues.Nil : BorderValues.Single }, 
                new BottomBorder { Val = removeBottom ? BorderValues.Nil : BorderValues.Single }
            )
        };

        cell.PrependChild(prop);

        return cell;
    }

    private TableCell CreateCellWithColor(string text, string color)
    {
        return new TableCell(
            new Paragraph(new Run(new Text(text))
            {
                RunProperties = new RunProperties(new Color() { Val = color })
            }));
    }

    private TableCell CreateCellWithColorNoBorders(string text, string color, bool removeTop, bool removeBottom)
    {
        TableCell cell = new TableCell(
            new Paragraph(new Run(new Text(text))
            {
                RunProperties = new RunProperties(new Color() { Val = color })
            }));

        TableCellProperties prop = new TableCellProperties
        {
            TableCellBorders = new TableCellBorders
            (
                new TopBorder { Val = removeTop ? BorderValues.Nil : BorderValues.Single },
                new BottomBorder { Val = removeBottom ? BorderValues.Nil : BorderValues.Single }
            )
        };

        cell.PrependChild(prop);

        return cell;
    }

    private TableCell CreateHeaderCell(string text)
    {
        return new TableCell(
            new Paragraph(new Run(new Text(text))
            {
                RunProperties = new RunProperties(new Bold())
            })
        )
        {
            TableCellProperties = new TableCellProperties(new Shading { Fill = "d3d3d3" })
        };
    }

    private TableCell CreateVerticalCell(string text, bool isFirst)
    {
        var vMerge = new VerticalMerge
        {
            Val = isFirst ? MergedCellValues.Restart : MergedCellValues.Continue
        };

        var props = new TableCellProperties(vMerge);
        return new TableCell(
            props,
            new Paragraph(new Run(new Text(text)))
        );
    }
}
