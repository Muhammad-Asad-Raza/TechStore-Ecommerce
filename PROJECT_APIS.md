{
  "info": {
    "name": "DropTech Website Backend APIs",
    "description": "Complete API collection for DropTech backend (local + live).",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    { "key": "base_url_local", "value": "http://localhost:7103" },
    { "key": "base_url_live", "value": "https://droptechwebsiteapi.droptech.io" },
    { "key": "base_url_live_official", "value": "https://websiteapis.droptech.io" },
    { "key": "base_url", "value": "{{base_url_live}}" },
    { "key": "token_admin", "value": "" },
    { "key": "token_user", "value": "" },
    { "key": "category_id", "value": "" },
    { "key": "product_id", "value": "" },
    { "key": "prebuilt_id", "value": "" },
    { "key": "custom_option_id", "value": "" },
    { "key": "contact_id", "value": "" },
    { "key": "order_id", "value": "" },
    { "key": "cart_item_id", "value": "" }
  ],
  "item": [
    {
      "name": "Health",
      "item": [
        {
          "name": "Health Check",
          "request": {
            "method": "GET",
            "url": "{{base_url}}/health"
          }
        }
      ]
    },
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register User",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Test User\",\n  \"email\": \"testuser@example.com\",\n  \"password\": \"User@12345\",\n  \"phone\": \"+1-470-555-9090\"\n}"
            },
            "url": "{{base_url}}/api/auth/register"
          }
        },
        {
          "name": "Login Admin",
          "event": [
            {
              "listen": "test",
              "script": {
                "type": "text/javascript",
                "exec": [
                  "const data = pm.response.json();",
                  "if (data && data.token) { pm.collectionVariables.set('token_admin', data.token); }"
                ]
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"admin@droptech.io\",\n  \"password\": \"Admin@12345\"\n}"
            },
            "url": "{{base_url}}/api/auth/login"
          }
        },
        {
          "name": "Login User",
          "event": [
            {
              "listen": "test",
              "script": {
                "type": "text/javascript",
                "exec": [
                  "const data = pm.response.json();",
                  "if (data && data.token) { pm.collectionVariables.set('token_user', data.token); }"
                ]
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"buyer1@droptech.io\",\n  \"password\": \"User@12345\"\n}"
            },
            "url": "{{base_url}}/api/auth/login"
          }
        },
        {
          "name": "Get Me (Admin)",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/auth/me"
          }
        }
      ]
    },
    {
      "name": "Uploads",
      "item": [
        {
          "name": "Upload Images",
          "request": {
            "method": "POST",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "body": {
              "mode": "formdata",
              "formdata": [
                { "key": "images", "type": "file", "src": "" },
                { "key": "images", "type": "file", "src": "" }
              ]
            },
            "url": "{{base_url}}/api/uploads/images"
          }
        }
      ]
    },
    {
      "name": "Categories",
      "item": [
        {
          "name": "Get Categories",
          "request": { "method": "GET", "url": "{{base_url}}/api/categories" }
        },
        {
          "name": "Create Category (Admin)",
          "request": {
            "method": "POST",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "body": {
              "mode": "formdata",
              "formdata": [
                { "key": "name", "value": "CPU", "type": "text" },
                { "key": "description", "value": "Processors", "type": "text" },
                { "key": "type", "value": "both", "type": "text" },
                { "key": "sortOrder", "value": "1", "type": "text" },
                { "key": "isActive", "value": "true", "type": "text" },
                { "key": "image", "type": "file", "src": "" }
              ]
            },
            "url": "{{base_url}}/api/categories"
          }
        },
        {
          "name": "Get Category By ID",
          "request": { "method": "GET", "url": "{{base_url}}/api/categories/{{category_id}}" }
        },
        {
          "name": "Update Category (Admin)",
          "request": {
            "method": "PUT",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "body": {
              "mode": "formdata",
              "formdata": [
                { "key": "name", "value": "CPU Updated", "type": "text" },
                { "key": "type", "value": "both", "type": "text" }
              ]
            },
            "url": "{{base_url}}/api/categories/{{category_id}}"
          }
        },
        {
          "name": "Delete Category (Admin)",
          "request": {
            "method": "DELETE",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/categories/{{category_id}}"
          }
        }
      ]
    },
    {
      "name": "Products",
      "item": [
        {
          "name": "Get Products",
          "request": { "method": "GET", "url": "{{base_url}}/api/products" }
        },
        {
          "name": "Get Products Filtered",
          "request": { "method": "GET", "url": "{{base_url}}/api/products?search=intel&page=1&limit=20" }
        },
        {
          "name": "Create Product (Admin JSON)",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Intel Core i7-14700K\",\n  \"category\": \"{{category_id}}\",\n  \"description\": \"High-performance CPU\",\n  \"price\": 420,\n  \"discountPercent\": 5,\n  \"stock\": 25,\n  \"brand\": \"Intel\",\n  \"modelNumber\": \"BX8071514700K\",\n  \"sku\": \"CPU-I7-14700K-DEMO\",\n  \"attributes\": {\"cores\":20,\"threads\":28,\"socket\":\"LGA1700\"},\n  \"tags\": [\"cpu\",\"intel\"],\n  \"listingType\": \"catalog\",\n  \"status\": \"published\"\n}"
            },
            "url": "{{base_url}}/api/products"
          }
        },
        {
          "name": "Create Product (User Marketplace)",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_user}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Used GTX 1660 Super\",\n  \"category\": \"{{category_id}}\",\n  \"description\": \"User marketplace product\",\n  \"price\": 150,\n  \"stock\": 2,\n  \"brand\": \"NVIDIA\",\n  \"condition\": \"used\"\n}"
            },
            "url": "{{base_url}}/api/products"
          }
        },
        {
          "name": "Get Product By ID",
          "request": { "method": "GET", "url": "{{base_url}}/api/products/{{product_id}}" }
        },
        {
          "name": "Update Product",
          "request": {
            "method": "PUT",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"price\": 399,\n  \"stock\": 20\n}" },
            "url": "{{base_url}}/api/products/{{product_id}}"
          }
        },
        {
          "name": "Delete Product",
          "request": {
            "method": "DELETE",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/products/{{product_id}}"
          }
        }
      ]
    },
    {
      "name": "Prebuilts",
      "item": [
        { "name": "Get Prebuilts", "request": { "method": "GET", "url": "{{base_url}}/api/prebuilts" } },
        {
          "name": "Create Prebuilt (Admin)",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"title\": \"DropTech Gaming Beast\",\n  \"description\": \"Assembled high-end PC\",\n  \"price\": 2200,\n  \"stock\": 5,\n  \"components\": [\n    {\"category\":\"{{category_id}}\",\"label\":\"CPU\",\"product\":\"{{product_id}}\",\"quantity\":1,\"unitPrice\":420}\n  ],\n  \"listingType\": \"catalog\",\n  \"status\": \"published\"\n}"
            },
            "url": "{{base_url}}/api/prebuilts"
          }
        },
        { "name": "Get Prebuilt By ID", "request": { "method": "GET", "url": "{{base_url}}/api/prebuilts/{{prebuilt_id}}" } },
        {
          "name": "Update Prebuilt",
          "request": {
            "method": "PUT",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"price\": 2099,\n  \"stock\": 4\n}" },
            "url": "{{base_url}}/api/prebuilts/{{prebuilt_id}}"
          }
        },
        {
          "name": "Delete Prebuilt",
          "request": {
            "method": "DELETE",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/prebuilts/{{prebuilt_id}}"
          }
        }
      ]
    },
    {
      "name": "Custom PC",
      "item": [
        { "name": "Builder Data", "request": { "method": "GET", "url": "{{base_url}}/api/custom-pc/builder" } },
        { "name": "Get Options", "request": { "method": "GET", "url": "{{base_url}}/api/custom-pc/options?search=amd&page=1&limit=50" } },
        {
          "name": "Create Option (Admin)",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"category\": \"{{category_id}}\",\n  \"title\": \"Intel Core i5 14th Gen\",\n  \"brand\": \"Intel\",\n  \"series\": \"i5\",\n  \"model\": \"14600K\",\n  \"estimatedPrice\": 320,\n  \"attributes\": {\"cores\":14,\"socket\":\"LGA1700\"},\n  \"isActive\": true\n}"
            },
            "url": "{{base_url}}/api/custom-pc/options"
          }
        },
        {
          "name": "Update Option (Admin)",
          "request": {
            "method": "PUT",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"estimatedPrice\": 299\n}" },
            "url": "{{base_url}}/api/custom-pc/options/{{custom_option_id}}"
          }
        },
        {
          "name": "Delete Option (Admin)",
          "request": {
            "method": "DELETE",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/custom-pc/options/{{custom_option_id}}"
          }
        }
      ]
    },
    {
      "name": "Contact",
      "item": [
        {
          "name": "Submit Contact",
          "request": {
            "method": "POST",
            "header": [{ "key": "Content-Type", "value": "application/json" }],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"John Doe\",\n  \"phone\": \"+1-470-433-2286\",\n  \"email\": \"john@example.com\",\n  \"message\": \"Need help with a gaming build\"\n}"
            },
            "url": "{{base_url}}/api/contact"
          }
        },
        {
          "name": "Get Contact Messages (Admin)",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/contact?status=new&page=1&limit=50"
          }
        },
        {
          "name": "Update Contact (Admin)",
          "request": {
            "method": "PUT",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"status\": \"in_progress\",\n  \"adminNotes\": \"Handled by support\"\n}" },
            "url": "{{base_url}}/api/contact/{{contact_id}}"
          }
        },
        {
          "name": "Delete Contact (Admin)",
          "request": {
            "method": "DELETE",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/contact/{{contact_id}}"
          }
        }
      ]
    },
    {
      "name": "Marketplace",
      "item": [
        { "name": "Marketplace Feed", "request": { "method": "GET", "url": "{{base_url}}/api/marketplace/feed" } },
        {
          "name": "My Listings",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/marketplace/my-listings"
          }
        },
        {
          "name": "Moderate Product (Admin)",
          "request": {
            "method": "PATCH",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"marketplaceStatus\": \"approved\",\n  \"status\": \"published\"\n}" },
            "url": "{{base_url}}/api/marketplace/product/{{product_id}}/moderate"
          }
        },
        {
          "name": "Moderate Build (Admin)",
          "request": {
            "method": "PATCH",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"marketplaceStatus\": \"approved\",\n  \"status\": \"published\"\n}" },
            "url": "{{base_url}}/api/marketplace/build/{{prebuilt_id}}/moderate"
          }
        }
      ]
    },
    {
      "name": "Cart",
      "item": [
        {
          "name": "Get Cart",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/cart"
          }
        },
        {
          "name": "Add Product to Cart",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_user}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"itemType\": \"product\",\n  \"productId\": \"{{product_id}}\",\n  \"quantity\": 1\n}" },
            "url": "{{base_url}}/api/cart/items"
          }
        },
        {
          "name": "Add Prebuilt to Cart",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_user}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"itemType\": \"prebuilt\",\n  \"prebuiltId\": \"{{prebuilt_id}}\",\n  \"quantity\": 1\n}" },
            "url": "{{base_url}}/api/cart/items"
          }
        },
        {
          "name": "Add Custom PC to Cart",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_user}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"itemType\": \"custom_pc\",\n  \"title\": \"My Custom Build\",\n  \"quantity\": 1,\n  \"customSelections\": [\"{{custom_option_id}}\"]\n}" },
            "url": "{{base_url}}/api/cart/items"
          }
        },
        {
          "name": "Update Cart Item",
          "request": {
            "method": "PATCH",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_user}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"quantity\": 2\n}" },
            "url": "{{base_url}}/api/cart/items/{{cart_item_id}}"
          }
        },
        {
          "name": "Remove Cart Item",
          "request": {
            "method": "DELETE",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/cart/items/{{cart_item_id}}"
          }
        },
        {
          "name": "Clear Cart",
          "request": {
            "method": "DELETE",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/cart"
          }
        }
      ]
    },
    {
      "name": "Orders",
      "item": [
        {
          "name": "Checkout",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_user}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"paymentMethod\": \"cod\",\n  \"shippingFee\": 20,\n  \"tax\": 15,\n  \"discount\": 0,\n  \"notes\": \"Please call before delivery\",\n  \"shippingAddress\": {\n    \"fullName\": \"John Doe\",\n    \"phone\": \"+1-470-555-1234\",\n    \"line1\": \"123 Tech Ave\",\n    \"city\": \"Atlanta\",\n    \"state\": \"GA\",\n    \"postalCode\": \"30301\",\n    \"country\": \"USA\"\n  }\n}"
            },
            "url": "{{base_url}}/api/orders/checkout"
          }
        },
        {
          "name": "My Orders",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/orders/mine"
          }
        },
        {
          "name": "Get Order By ID",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/orders/{{order_id}}"
          }
        },
        {
          "name": "Get All Orders (Admin)",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_admin}}" }],
            "url": "{{base_url}}/api/orders?status=pending&paymentStatus=paid&page=1&limit=50"
          }
        },
        {
          "name": "Update Order (Admin)",
          "request": {
            "method": "PATCH",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_admin}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": { "mode": "raw", "raw": "{\n  \"status\": \"shipped\",\n  \"paymentStatus\": \"paid\",\n  \"notes\": \"Packed and handed to courier\"\n}" },
            "url": "{{base_url}}/api/orders/{{order_id}}"
          }
        }
      ]
    },
    {
      "name": "Users",
      "item": [
        {
          "name": "Get My Profile",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/users/me"
          }
        },
        {
          "name": "Update My Profile",
          "request": {
            "method": "PUT",
            "header": [
              { "key": "Authorization", "value": "Bearer {{token_user}}" },
              { "key": "Content-Type", "value": "application/json" }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Updated User\",\n  \"phone\": \"+1-470-000-0000\",\n  \"avatar\": \"https://example.com/avatar.png\",\n  \"address\": {\n    \"line1\": \"Street 1\",\n    \"city\": \"Atlanta\",\n    \"state\": \"GA\",\n    \"postalCode\": \"30301\",\n    \"country\": \"USA\"\n  }\n}"
            },
            "url": "{{base_url}}/api/users/me"
          }
        },
        {
          "name": "User Dashboard",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/users/dashboard"
          }
        },
        {
          "name": "My Inventory",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/users/inventory"
          }
        },
        {
          "name": "My Sales",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/users/sales"
          }
        },
        {
          "name": "My Purchases",
          "request": {
            "method": "GET",
            "header": [{ "key": "Authorization", "value": "Bearer {{token_user}}" }],
            "url": "{{base_url}}/api/users/purchases"
          }
        }
      ]
    }
  ]
}
