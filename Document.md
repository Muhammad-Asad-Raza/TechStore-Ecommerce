# DropTech Backend API Documentation

This document is generated from the current implementation in `src/routes/*` and `src/controllers/*`.

## 1. Base URLs

- Live: `https://droptechwebsiteapi.droptech.io`
- API root: `/api`
- Full API base: `https://droptechwebsiteapi.droptech.io/api`

Set shell variables for cURL examples:

```bash
BASE_URL="https://droptechwebsiteapi.droptech.io/api"
TOKEN_USER="<paste_user_jwt>"
TOKEN_ADMIN="<paste_admin_jwt>"
```

## 2. Auth Header

For protected endpoints:

```http
Authorization: Bearer <token>
```

## 3. Standard Response Shape

Success:

```json
{
  "success": true,
  "...": "endpoint specific fields"
}
```

Error:

```json
{
  "success": false,
  "message": "Error message"
}
```

Common auth errors:

- `401 Unauthorized` (`Unauthorized`, `Token is invalid or expired`, `Invalid user session`)
- `403 Forbidden`

## 4. Enums You Can Send

- `User.role`: `admin | user`
- `Category.type`: `catalog | component | both`
- `Product.condition`: `new | used | refurbished`
- `Product.listingType`: `catalog | marketplace`
- `Product.marketplaceStatus`: `pending | approved | rejected`
- `Product.status`: `draft | published | archived`
- `Prebuilt.listingType`: `catalog | marketplace`
- `Prebuilt.marketplaceStatus`: `pending | approved | rejected`
- `Prebuilt.status`: `draft | published | archived`
- `Cart/Order.itemType`: `product | prebuilt | custom_pc`
- `Contact.status`: `new | in_progress | resolved`
- `Order.status`: `pending | processing | shipped | delivered | cancelled`
- `Order.paymentStatus`: `unpaid | paid | refunded`
- `Order.paymentMethod`: `cod | card | bank_transfer`

## 5. Real Use-Case Flows

## 5.1 User Buys a Product (Catalog or Marketplace)

1. User opens product list page.
   API hit: `GET /api/products`
2. User clicks a product.
   API hit: `GET /api/products/:id`
3. User adds product to cart.
   API hit: `POST /api/cart/items`
4. User views cart.
   API hit: `GET /api/cart`
5. User checks out.
   API hit: `POST /api/orders/checkout`
6. User sees order history.
   API hit: `GET /api/orders/mine`

### Example cURL sequence

```bash
# 1) Browse products
curl "$BASE_URL/products?listingType=catalog&page=1&limit=10"

# 2) Add to cart
curl -X POST "$BASE_URL/cart/items" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{
    "itemType": "product",
    "productId": "PUT_PRODUCT_ID_HERE",
    "quantity": 1
  }'

# 3) Checkout
curl -X POST "$BASE_URL/orders/checkout" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentMethod": "card",
    "shippingFee": 15,
    "tax": 12,
    "discount": 0,
    "shippingAddress": {
      "fullName": "John Buyer",
      "phone": "+1-470-555-0104",
      "line1": "123 Tech Ave",
      "city": "Atlanta",
      "state": "GA",
      "postalCode": "30301",
      "country": "USA"
    }
  }'
```

## 5.2 Seller Lists a Marketplace Product

1. Seller logs in.
2. Seller optionally uploads images (`POST /api/uploads/images`).
3. Seller creates product (`POST /api/products`).
   For users, backend forces `listingType=marketplace`.
4. Seller views own listings (`GET /api/marketplace/my-listings`).
5. Admin moderates listing (`PATCH /api/marketplace/product/:id/moderate`).

## 6. Endpoint Reference

Base prefix for all below: `/api` unless noted.

## 6.1 Health + Static Images

### `GET /health`

Use case: uptime check.

```bash
curl "https://droptechwebsiteapi.droptech.io/health"
```

Response:

```json
{
  "success": true,
  "message": "DropTech API is running"
}
```

### `GET /images/:filename`

Use case: render uploaded image in frontend.

```bash
curl "https://droptechwebsiteapi.droptech.io/images/your-file.jpg"
```

## 6.2 Auth

### `POST /auth/register`

Use case: create new user account.

Payload:

```json
{
  "name": "John Buyer",
  "email": "buyer1@droptech.io",
  "password": "User@12345",
  "phone": "+1-470-555-0104"
}
```

```bash
curl -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Buyer",
    "email": "buyer1@droptech.io",
    "password": "User@12345",
    "phone": "+1-470-555-0104"
  }'
```

Success (`201`):

```json
{
  "success": true,
  "token": "JWT_TOKEN",
  "user": {
    "id": "USER_ID",
    "name": "John Buyer",
    "email": "buyer1@droptech.io",
    "phone": "+1-470-555-0104",
    "role": "user"
  }
}
```

### `POST /auth/login`

Use case: login and obtain JWT.

Payload:

```json
{
  "email": "admin@droptech.io",
  "password": "Admin@12345"
}
```

```bash
curl -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@droptech.io","password":"Admin@12345"}'
```

Success (`200`): same shape as register.

### `GET /auth/me` (Protected)

Use case: fetch logged-in user profile from token.

```bash
curl "$BASE_URL/auth/me" -H "Authorization: Bearer $TOKEN_USER"
```

## 6.3 Categories

### `GET /categories`

Use case: category menu/filter data.
Query params: `type`, `isActive`

```bash
curl "$BASE_URL/categories?type=both&isActive=true"
```

Response:

```json
{
  "success": true,
  "count": 18,
  "categories": [
    {
      "_id": "CATEGORY_ID",
      "name": "CPU",
      "slug": "cpu",
      "type": "both",
      "imageUrl": "https://droptechwebsiteapi.droptech.io/images/file.jpg"
    }
  ]
}
```

### `GET /categories/:id`

Use case: category detail page or admin edit form.

```bash
curl "$BASE_URL/categories/CATEGORY_ID"
```

### `POST /categories` (Admin, multipart)

Use case: admin creates category.

Payload fields: `name` (required), `slug`, `description`, `type`, `icon`, `sortOrder`, `isActive`, file `image`.

```bash
curl -X POST "$BASE_URL/categories" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -F "name=GPU" \
  -F "type=both" \
  -F "description=Graphics cards" \
  -F "image=@/absolute/path/gpu.jpg"
```

### `PUT /categories/:id` (Admin, multipart)

Use case: admin updates category.

```bash
curl -X PUT "$BASE_URL/categories/CATEGORY_ID" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -F "name=Graphics Card"
```

### `DELETE /categories/:id` (Admin)

Use case: admin removes category.

```bash
curl -X DELETE "$BASE_URL/categories/CATEGORY_ID" \
  -H "Authorization: Bearer $TOKEN_ADMIN"
```

## 6.4 Products

### `GET /products`

Use case: product listing page with filters and pagination.

Query params:

- `search`
- `category`
- `minPrice`
- `maxPrice`
- `listingType`
- `status`
- `sellerType`
- `page` (default `1`)
- `limit` (default `20`, max `100`)
- `sort` (default `-createdAt`)

```bash
curl "$BASE_URL/products?search=rtx&listingType=catalog&page=1&limit=12"
```

Response:

```json
{
  "success": true,
  "page": 1,
  "limit": 12,
  "total": 1,
  "pages": 1,
  "products": [
    {
      "_id": "PRODUCT_ID",
      "name": "NVIDIA GeForce RTX 4070 Super",
      "listingType": "catalog",
      "finalPrice": 623.04,
      "status": "published",
      "imageUrls": ["https://droptechwebsiteapi.droptech.io/images/file.jpg"]
    }
  ]
}
```

### `GET /products/:id`

Use case: product detail page.

```bash
curl "$BASE_URL/products/PRODUCT_ID"
```

### `POST /products` (Protected; JSON or multipart)

Use case: create product listing.

Required: `name`, `category`, `description`, `price`.

For normal user, backend sets `listingType=marketplace`.

```bash
curl -X POST "$BASE_URL/products" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Used RTX 3070",
    "category": "CATEGORY_ID",
    "description": "Working perfectly",
    "price": 290,
    "condition": "used",
    "stock": 1,
    "listingType": "catalog"
  }'
```

Success (`201`):

```json
{
  "success": true,
  "product": {
    "_id": "PRODUCT_ID",
    "name": "Used RTX 3070",
    "listingType": "marketplace",
    "sellerType": "user"
  }
}
```

### `PUT /products/:id` (Protected)

Use case: update product.

- Admin: can update any product.
- User: only own marketplace products.

```bash
curl -X PUT "$BASE_URL/products/PRODUCT_ID" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{"price":275,"stock":2,"status":"published"}'
```

### `DELETE /products/:id` (Protected)

Use case: remove product.

```bash
curl -X DELETE "$BASE_URL/products/PRODUCT_ID" \
  -H "Authorization: Bearer $TOKEN_USER"
```

## 6.5 Prebuilt PCs

### `GET /prebuilts`

Use case: prebuilt listing page.

Query params: `search`, `listingType`, `status`, `page`, `limit`, `sort`.

```bash
curl "$BASE_URL/prebuilts?listingType=catalog&page=1&limit=10"
```

### `GET /prebuilts/:id`

Use case: prebuilt detail page.

```bash
curl "$BASE_URL/prebuilts/PREBUILT_ID"
```

### `POST /prebuilts` (Protected; JSON or multipart)

Use case: create new prebuilt listing.

Required: `title`, `description`, `price`.
Optional `components` array item:

- `category` (required)
- `label` (required)
- optional `product`
- optional `customOption`
- `quantity`, `unitPrice`, `notes`

```bash
curl -X POST "$BASE_URL/prebuilts" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "DropTech Gaming Build",
    "description": "1440p build",
    "price": 1799,
    "stock": 4,
    "components": [
      {
        "category": "CATEGORY_CPU_ID",
        "label": "CPU",
        "product": "PRODUCT_ID",
        "quantity": 1,
        "unitPrice": 420
      }
    ]
  }'
```

### `PUT /prebuilts/:id` (Protected)

Use case: update prebuilt.

- Admin: can update any.
- User: only own marketplace prebuilts.

```bash
curl -X PUT "$BASE_URL/prebuilts/PREBUILT_ID" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{"price":849,"stock":1}'
```

### `DELETE /prebuilts/:id` (Protected)

Use case: delete prebuilt.

```bash
curl -X DELETE "$BASE_URL/prebuilts/PREBUILT_ID" \
  -H "Authorization: Bearer $TOKEN_USER"
```

## 6.6 Custom PC Builder

### `GET /custom-pc/builder`

Use case: frontend builder screen loads categories + options grouped.

```bash
curl "$BASE_URL/custom-pc/builder"
```

Response:

```json
{
  "success": true,
  "groups": [
    {
      "category": {
        "_id": "CATEGORY_ID",
        "name": "CPU"
      },
      "options": [
        {
          "_id": "OPTION_ID",
          "title": "Intel Core i7 14th Gen",
          "estimatedPrice": 420
        }
      ]
    }
  ]
}
```

### `GET /custom-pc/options`

Use case: list options (admin panel or search/filter in app).

Query params: `category`, `search`, `brand`, `isActive`, `page`, `limit`.

```bash
curl "$BASE_URL/custom-pc/options?search=ryzen&brand=amd&page=1&limit=20"
```

### `POST /custom-pc/options` (Admin, JSON or multipart)

Use case: admin creates custom builder option.
Required: `category`, `title`.

```bash
curl -X POST "$BASE_URL/custom-pc/options" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{
    "category": "CATEGORY_ID",
    "title": "AMD Ryzen 9 7900",
    "brand": "AMD",
    "estimatedPrice": 399,
    "attributes": {"cores": 12}
  }'
```

### `PUT /custom-pc/options/:id` (Admin)

Use case: update custom option.

```bash
curl -X PUT "$BASE_URL/custom-pc/options/OPTION_ID" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"estimatedPrice":389,"isActive":true}'
```

### `DELETE /custom-pc/options/:id` (Admin)

Use case: remove custom option.

```bash
curl -X DELETE "$BASE_URL/custom-pc/options/OPTION_ID" \
  -H "Authorization: Bearer $TOKEN_ADMIN"
```

## 6.7 Contact

### `POST /contact`

Use case: public contact form submission from website.
Required: `name`, `email`, `message`.

```bash
curl -X POST "$BASE_URL/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Jane Doe",
    "phone":"+1 470 555 0099",
    "email":"jane@example.com",
    "message":"Need advice on a gaming build"
  }'
```

Success (`201`):

```json
{
  "success": true,
  "message": "Your message has been submitted successfully",
  "contact": {
    "_id": "CONTACT_ID",
    "status": "new"
  }
}
```

### `GET /contact` (Admin)

Use case: admin inbox listing.
Query params: `status`, `page`, `limit`.

```bash
curl "$BASE_URL/contact?status=new&page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_ADMIN"
```

### `PUT /contact/:id` (Admin)

Use case: admin marks message progress/resolution.

Payload fields: `status`, `adminNotes`.

```bash
curl -X PUT "$BASE_URL/contact/CONTACT_ID" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved","adminNotes":"Replied by email"}'
```

### `DELETE /contact/:id` (Admin)

Use case: remove contact message.

```bash
curl -X DELETE "$BASE_URL/contact/CONTACT_ID" \
  -H "Authorization: Bearer $TOKEN_ADMIN"
```

## 6.8 Marketplace

### `GET /marketplace/feed`

Use case: public marketplace page (approved/published only).

```bash
curl "$BASE_URL/marketplace/feed"
```

Response:

```json
{
  "success": true,
  "products": [],
  "builds": []
}
```

### `GET /marketplace/my-listings` (Protected)

Use case: seller sees own marketplace products/builds.

```bash
curl "$BASE_URL/marketplace/my-listings" \
  -H "Authorization: Bearer $TOKEN_USER"
```

### `PATCH /marketplace/:type/:id/moderate` (Admin)

Use case: admin approves/rejects listing.

Path param:

- `type`: `product` or `build`

Payload fields:

- `marketplaceStatus`
- `status`

```bash
curl -X PATCH "$BASE_URL/marketplace/product/PRODUCT_ID/moderate" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"marketplaceStatus":"approved","status":"published"}'
```

## 6.9 Cart (All Protected)

### `GET /cart`

Use case: cart page fetch.

```bash
curl "$BASE_URL/cart" -H "Authorization: Bearer $TOKEN_USER"
```

### `POST /cart/items`

Use case: add item to cart.

`itemType=product` payload:

```json
{
  "itemType": "product",
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

`itemType=prebuilt` payload:

```json
{
  "itemType": "prebuilt",
  "prebuiltId": "PREBUILT_ID",
  "quantity": 1
}
```

`itemType=custom_pc` payload:

```json
{
  "itemType": "custom_pc",
  "title": "My Custom Build",
  "quantity": 1,
  "customSelections": ["OPTION_ID_1", "OPTION_ID_2"]
}
```

```bash
curl -X POST "$BASE_URL/cart/items" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{"itemType":"product","productId":"PRODUCT_ID","quantity":1}'
```

### `PATCH /cart/items/:itemId`

Use case: user changes quantity in cart UI.

```bash
curl -X PATCH "$BASE_URL/cart/items/CART_ITEM_ID" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{"quantity":3}'
```

### `DELETE /cart/items/:itemId`

Use case: remove one cart line item.

```bash
curl -X DELETE "$BASE_URL/cart/items/CART_ITEM_ID" \
  -H "Authorization: Bearer $TOKEN_USER"
```

### `DELETE /cart`

Use case: clear entire cart.

```bash
curl -X DELETE "$BASE_URL/cart" \
  -H "Authorization: Bearer $TOKEN_USER"
```

## 6.10 Orders

### `POST /orders/checkout` (Protected)

Use case: place order from current cart.

Payload:

```json
{
  "paymentMethod": "cod",
  "shippingFee": 0,
  "tax": 0,
  "discount": 0,
  "notes": "Leave at door",
  "shippingAddress": {
    "fullName": "John Buyer",
    "phone": "+1-470-555-0104",
    "line1": "123 Tech Ave",
    "city": "Atlanta",
    "state": "GA",
    "postalCode": "30301",
    "country": "USA"
  }
}
```

```bash
curl -X POST "$BASE_URL/orders/checkout" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentMethod":"cod",
    "shippingFee":0,
    "tax":0,
    "discount":0,
    "shippingAddress":{"fullName":"John Buyer","line1":"123 Tech Ave","city":"Atlanta"}
  }'
```

Success (`201`):

```json
{
  "success": true,
  "order": {
    "_id": "ORDER_ID",
    "orderNumber": "DT-260305-1741170000000-1234",
    "status": "pending",
    "paymentStatus": "unpaid",
    "items": []
  }
}
```

### `GET /orders/mine` (Protected)

Use case: user order history page.

```bash
curl "$BASE_URL/orders/mine" -H "Authorization: Bearer $TOKEN_USER"
```

### `GET /orders/:id` (Protected)

Use case: order detail page.

- Buyer can access own order.
- Admin can access all.

```bash
curl "$BASE_URL/orders/ORDER_ID" -H "Authorization: Bearer $TOKEN_USER"
```

### `GET /orders` (Admin)

Use case: admin order management table.
Query params: `status`, `paymentStatus`, `page`, `limit`.

```bash
curl "$BASE_URL/orders?status=processing&page=1&limit=20" \
  -H "Authorization: Bearer $TOKEN_ADMIN"
```

### `PATCH /orders/:id` (Admin)

Use case: admin updates order status/payment.

Payload fields: `status`, `paymentStatus`, `notes`.

```bash
curl -X PATCH "$BASE_URL/orders/ORDER_ID" \
  -H "Authorization: Bearer $TOKEN_ADMIN" \
  -H "Content-Type: application/json" \
  -d '{"status":"shipped","paymentStatus":"paid","notes":"Tracking added"}'
```

## 6.11 User Panel (All Protected)

### `GET /users/me`

Use case: profile page.

```bash
curl "$BASE_URL/users/me" -H "Authorization: Bearer $TOKEN_USER"
```

### `PUT /users/me`

Use case: edit own profile.

Payload fields:

- `name`
- `phone`
- `avatar`
- `address` object

```bash
curl -X PUT "$BASE_URL/users/me" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Buyer Updated",
    "phone":"+1-470-555-7777",
    "address":{"line1":"New Address","city":"Austin","country":"USA"}
  }'
```

### `GET /users/dashboard`

Use case: dashboard KPIs.

Response includes:

- `inventoryCount`
- `productInventoryCount`
- `buildInventoryCount`
- `ordersPlaced`
- `totalSpent`
- `totalSalesAmount`

```bash
curl "$BASE_URL/users/dashboard" -H "Authorization: Bearer $TOKEN_USER"
```

### `GET /users/inventory`

Use case: seller inventory page for own marketplace listings.

```bash
curl "$BASE_URL/users/inventory" -H "Authorization: Bearer $TOKEN_USER"
```

### `GET /users/sales`

Use case: seller sales report from orders where item seller is current user.

```bash
curl "$BASE_URL/users/sales" -H "Authorization: Bearer $TOKEN_USER"
```

### `GET /users/purchases`

Use case: user purchases list and total spent.

```bash
curl "$BASE_URL/users/purchases" -H "Authorization: Bearer $TOKEN_USER"
```

## 6.12 Uploads

### `POST /uploads/images` (Protected, multipart)

Use case: upload product/category/prebuilt/custom option images first, then send returned `path` in create/update payload.

Form-data:

- `images` (multiple files, max 10, image only, max 5MB each)

```bash
curl -X POST "$BASE_URL/uploads/images" \
  -H "Authorization: Bearer $TOKEN_USER" \
  -F "images=@/absolute/path/image1.jpg" \
  -F "images=@/absolute/path/image2.png"
```

Success (`201`):

```json
{
  "success": true,
  "images": [
    {
      "path": "images/1741160000000-image1.jpg",
      "url": "https://droptechwebsiteapi.droptech.io/images/1741160000000-image1.jpg"
    }
  ]
}
```

## 7. Notes for Frontend Integration

- `GET /products` and `GET /prebuilts` for guest users only return published listings and approved marketplace entries.
- `custom_pc` cart items do not affect stock; only `product` and `prebuilt` stock are decremented at checkout.
- Checkout empties the cart after successful order creation.
- `itemId` in cart update/delete is the subdocument id from `cart.items[]._id`.
- Image URLs are available as `imageUrl` or `imageUrls[]` in mapped responses.
