import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { amazon_url } = await req.json();
    if (!amazon_url) {
      return Response.json({ error: 'amazon_url is required' }, { status: 400 });
    }

    // Fetch the Amazon page HTML
    const pageRes = await fetch(amazon_url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-IN,en;q=0.9',
        'Accept': 'text/html,application/xhtml+xml,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });

    const html = await pageRes.text();

    // Use InvokeLLM to extract structured data from the page
    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt: `Extract product details from this Amazon product page HTML. 
      Return a JSON object with these fields:
      - name: full product name
      - short_description: 1 sentence tagline (max 100 chars)
      - description: 2-3 sentence description
      - price: current price as a number (in INR, digits only, no symbols)
      - original_price: MRP/original price as a number if shown, else null
      - rating: rating out of 5 as a number, e.g. 4.2, or null
      - image_url: main product image URL (high resolution if possible)
      - category: one of [smartphones, laptops, smartwatches, headphones, gaming, home_appliances, gadgets]
      - specs: array of {label, value} objects for key specs (max 10)
      - pros: array of 3-5 short pro strings based on the product features
      - cons: array of 2-3 short con strings based on typical drawbacks
      - badge: one of [new, bestseller, limited, sale, ""] based on any badges shown
      
      HTML (truncated to first 80000 chars):
      ${html.slice(0, 80000)}`,
      response_json_schema: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          short_description: { type: 'string' },
          description: { type: 'string' },
          price: { type: 'number' },
          original_price: { type: ['number', 'null'] },
          rating: { type: ['number', 'null'] },
          image_url: { type: 'string' },
          category: { type: 'string' },
          specs: { type: 'array', items: { type: 'object', properties: { label: { type: 'string' }, value: { type: 'string' } } } },
          pros: { type: 'array', items: { type: 'string' } },
          cons: { type: 'array', items: { type: 'string' } },
          badge: { type: 'string' },
        },
      },
    });

    return Response.json({ product: { ...result, amazon_url } });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});