namespace backend.Models;

public class Item
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Description { get; set; }
    public string ItemType { get; set; }
    public string ItemCategory { get; set; }
    public string ItemLocation { get; set; }
    public string UserId { get; set; }
    public string ImageUrl { get; set; }
    public ApplicationUser User { get; set; }
}