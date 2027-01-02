using EmployeeAdminPortal.Data;
using EmployeeAdminPortal.Model;
using EmployeeAdminPortal.Model.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeAdminPortal.Controllers
{


    //localhost:xxx/api/employees
    [Route("api/[controller]")]
    [ApiController]

    public class EmployeesController : ControllerBase
    {

        //Database 
        private readonly ApplicationDBContext dbContext;


        //Database 
        public EmployeesController(ApplicationDBContext dbContext)
        {
            this.dbContext = dbContext;
        }



        //API for Geting all the Employees
        [HttpGet]
        [Route("GetEmployee")]
        public IActionResult GetAllEmployees()
        {
            var allEmployees = dbContext.Employees.ToList();
            return Ok(allEmployees);
        }



        //API for Geting Employees by thier IDs
        [HttpGet]
        [Route("{id:guid}")]
        public IActionResult GetEmployeeById(Guid id)
        {
            var employee = dbContext.Employees.Find(id);
            if(employee is null)
            {
                return NotFound();
            }
            return Ok(employee);
        }



        //API for Adding Employees 
        [HttpPost]
        public IActionResult AddEmployee(AddEmployeeDto addEmployeeDto)
        {
            var employeeEntity = new Employee()
            {
                Name = addEmployeeDto.Name,
                Email = addEmployeeDto.Email,
                Phone = addEmployeeDto.Phone,
                Salary = addEmployeeDto.Salary
            };

            dbContext.Employees.Add(employeeEntity);
            dbContext.SaveChanges();

            return Ok(employeeEntity);

         }


        //API for Updating Employees by thier Ids
        [HttpPut]
        [Route("{id:guid}")]

        public IActionResult UpdateEmployee(Guid id, UpdateEmployeeDto updateEmployeedto)
        {
            var employee = dbContext.Employees.Find(id);

            if(employee is null)
            {
                return NotFound();
            }

            employee.Name = updateEmployeedto.Name;
            employee.Email = updateEmployeedto.Email;
            employee.Phone = updateEmployeedto.Phone;
            employee.Salary = updateEmployeedto.Salary;

            dbContext.SaveChanges();

            return Ok(employee);
        }


        //API for Deleting Employees by thier Ids
        [HttpDelete]
        [Route("{id:guid}")]
        public IActionResult DeleteEmployee(Guid id)
        {
            var employee = dbContext.Employees.Find(id);

            if(employee is null)
            {
                return NotFound();
            }

            dbContext.Employees.Remove(employee);
            dbContext.SaveChanges();

            return Ok();
        }
    }
}
