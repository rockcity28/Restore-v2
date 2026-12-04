using Api.Entities;
using Api.Extensions;
using API.Controllers;
using API.Data;
using API.DTOs;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

public class BasketController(StoreContext context) : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<BasketDto>> GetBasket()
    {
        var basket = await RetrieveBasket();

        if (basket == null) return NoContent();

        return basket.ToDto();
    }

    [HttpPost]
    public async Task<ActionResult<BasketDto>> AddItemToBasket(int productId, int quantity)
    {
        //get basket
        var basket = await RetrieveBasket();
        //create basket
        basket ??= CreateBasket();
        //get product
        var product = await context.Products.FindAsync(productId);
        if (product == null) return  BadRequest("Problem adding item to basket");
        //add item to basket
        basket.AddItem(product, quantity);
        //save changes
        var result = await context.SaveChangesAsync() > 0;
        
        if(result) return CreatedAtAction(nameof(GetBasket), basket.ToDto());

        return BadRequest("Problem updating Basket");
    }

   

    [HttpDelete]
    public async Task<ActionResult> RemoveItemFromBasket(int productId, int quantity)
    {
        //get basket
        var basket = await RetrieveBasket();
        //remove item from basket or reduce its quantity
        if (basket == null) return BadRequest("unable to retrieve basket");

        basket.RemoveItem(productId, quantity);
        //save changes
        var result = await context.SaveChangesAsync() > 0;

        if (result) return Ok();

        return BadRequest("Just testing");
    }

    private Basket CreateBasket()
    {
        var basketId = Guid.NewGuid().ToString();
        var CookieOptions = new CookieOptions
        {
            IsEssential = true,
            Expires = DateTime.UtcNow.AddDays(30)
        };
        Response.Cookies.Append("basketId", basketId, CookieOptions);
        var basket = new Basket { BasketId = basketId };
        context.Baskets.Add(basket);
        return basket;
    }

    private async Task<Basket?> RetrieveBasket()
    {
        return await context.Baskets
            .Include(x => x.Items)
            .ThenInclude(x => x.Product)
            .FirstOrDefaultAsync(x => x.BasketId == Request.Cookies["basketId"]);
    }
}