using System.ComponentModel.DataAnnotations;

namespace EmployeeAPI.Models
{
    public class Department
    {
        public int Id { get; set; }

        [Required]
        [StringLength(100, MinimumLength = 2)]
        public string Name { get; set; } = string.Empty;

        //navigation property for related employees
        public ICollection<Employee>? Employees { get; set; }
    }
}
