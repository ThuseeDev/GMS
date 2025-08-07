namespace GMS.Reconciliation.Application.Common;
public static class GMSConstants
{
    public const string ReportNoDocuments = "No documents found for the given request Id to create a Comparison Result";
    public const string ReportNoGMSExtracts = "No data extractions available from GMS document";
    public const string ReportNoCASExtracts = "No data extractions available from CAS documents";
    public const string ReportMatching = "Security is reconciled";
    public const string ReportMissingInCAS = "Security found in GMS and missing in uploaded e-CAS";
    public const string ReportMissingInGMS = "Security missing in GMS. Found in uploaded document: {0}";
    public const string ReportReconciliationReportName = "GMSReconciliationReport_{0}.docx";
    public const string ReportNoAction = "Great job! No further action";
    public const string ReportUpdateGMS = "Update either security or correct ISIN of the security in GMS";
    public const string ReportUpdateDisposalGMS = "";
    public const string ReportIncorrectISIN = "Check and rectify incorrect ISIN in GMS";
    public const string ReportScenario1Action = "Scenario 1 Action: Check and rectify incorrect ISIN in GMS";
    public const string ReportScenario2Action = "Scenario 2 Action: Update disposal in GMS";
    public const string ReportScenario3Action = "Scenario 3 Action: No further action";
    public const string ReportColorBlack = "0d0b0b";
    public const string ReportColorRed = "fd250a";
    public const string ReportColorAmber = "f6ab4d";
    public const string ReportColorGreen = "07c30b";
    public const string RoleAdmin = "Admin";
    public const string ReportPossibleScenario1 = "Possible Scenario 1: Incorrect ISIN in GMS";
    public const string ReportPossibleScenario2 = "Possible Scenario 2: Security disposed but not updated";
    public const string ReportPossibleScenario3 = "Possible Scenario 3: Acquired post date of e-CAS or through another demat account";
}
