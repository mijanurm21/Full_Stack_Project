using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using JobPortallApi.Models;

namespace JobPortallApi.Modals
{
    public class Job
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public string JobTitle { get; set; }
        [Required]
        public string Company { get; set; }
        [Required]

        public string Description { get; set; }

        public DateTime Created { get; set; } = DateTime.Now;
        [Required]
        public string Skills { get; set; }
        [Required]
        public string Type { get; set; }
        [Required]
        public int Experience { get; set; }

    }
}