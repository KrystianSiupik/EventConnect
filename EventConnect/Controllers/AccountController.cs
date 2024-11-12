using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EventConnect.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using EventConnect.Services;
using Microsoft.AspNetCore.Authorization;

namespace EventConnect.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AccountController : ControllerBase
    {
        private readonly IAccountService _accountService;
        public AccountController(IAccountService accountService)
        {
            _accountService = accountService;  
        }
        
        [HttpPost("register")]
        public ActionResult RegisterUser([FromBody]RegisterUserDto dto){
            var token = _accountService.RegisterUser(dto);
            return Ok(new { token });
        }

        [HttpPost("login")]
        public ActionResult Login([FromBody] LoginDto dto)
        {
            var token = _accountService.GenerateJwt(dto);
            return Ok(new { token });
        }
    }
}