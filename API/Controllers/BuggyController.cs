using System;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class BuggyController : BaseApiController
{
    [HttpGet("notfound")]
    public ActionResult GetNotFound()
    {
        return Problem(
            statusCode: StatusCodes.Status404NotFound,
            title: "The requested resource was not found.");
    }

    [HttpGet("bad-request")]
    public ActionResult GetBadRequest()
    {
        return BadRequest("This was not a good request");
    }

    [HttpGet("unauthorized")]
    public ActionResult GetUnauthorized()
    {
        return Problem(
            statusCode: StatusCodes.Status401Unauthorized,
            title: "Authentication is required for this request.");
    }

    [HttpGet("validation-error")]
    public ActionResult GetValidationError()
    {
        ModelState.AddModelError("Problem1", "This is the first error");
        ModelState.AddModelError("Problem2", "This is the second error");
        return ValidationProblem(ModelState);
    }

    [HttpGet("server-error")]
    public ActionResult GetServerError()
    {
        throw new Exception("This is a server error");
    }
}