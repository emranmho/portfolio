namespace Portfolio.Domain;

/// <summary>
/// The longer story behind a main project, written under <c>details:</c> in its
/// content file. Settable properties so the YAML and JSON readers can fill it.
/// </summary>
public sealed class ProjectDetails
{
    public string Company { get; set; } = "";
    public string Role { get; set; } = "";
    public string BuiltWith { get; set; } = "";
    public ProjectStat? Stat { get; set; }
    public string Result { get; set; } = "";
    public ProjectDiagram? Diagram { get; set; }
    public List<ProjectPoint> Points { get; set; } = [];
}

public sealed class ProjectStat
{
    public string Value { get; set; } = "";

    /// <summary>Shown extra large; for the one number that matters most.</summary>
    public bool Large { get; set; }
}

public sealed class ProjectDiagram
{
    /// <summary>What the diagram shows, for people who can't see it.</summary>
    public string Label { get; set; } = "";

    /// <summary>Rows of boxes, joined by arrows from top to bottom.</summary>
    public List<List<ProjectDiagramBox>> Rows { get; set; } = [];
}

public sealed class ProjectDiagramBox
{
    public string Title { get; set; } = "";
    public string Note { get; set; } = "";
    public bool Highlight { get; set; }
}

public sealed class ProjectPoint
{
    public string Title { get; set; } = "";
    public string Text { get; set; } = "";
}
