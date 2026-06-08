# RenzScents - Product Showcase Website
## Website Architecture Plan

---

## Table of Contents
1. Website Architecture
2. Page Planning
3. Design Style
4. Target Audience
5. Technical Implementation
6. Marketing Strategy
7. Product Information
8. User Experience Flow

---

## 1. Website Architecture

### Site Structure
```
RenzScents Website
│
├── Home (index.html)
│   ├── Hero Section
│   ├── Promotional Marquee
│   ├── Featured Products Grid
│   ├── Marketing/Promotional Section
│   └── Footer
│
├── Shop (shop.html)
│   ├── Complete Product Catalog
│   ├── Product Cards with Details
│   └── Footer
│
├── Brand Story (about.html)
│   ├── Company Introduction
│   ├── Brand Philosophy
│   ├── Values Section
│   └── Footer
│
└── Shopping Cart (cart.html)
    ├── Cart Items Management
    ├── Order Summary
    ├── Checkout Section
    └── Payment Confirmation

```

### Navigation Structure
- **Global Navigation Bar**: Present on all pages
  - Logo (links to home)
  - Home link
  - Shop link
  - Brand link
  - User badge (showing logged-in status)
  - Language toggle (EN/中文)
  - Shopping cart icon with badge

### Technical Architecture
- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Storage**: Local Storage for cart persistence
- **Fonts**: Google Fonts (Cormorant Garamond, Outfit)
- **Images**: External CDN (Unsplash, Pexels)
- **Responsive**: Mobile-first design approach

---

## 2. Page Planning

### 2.1 Home Page (index.html)
**Purpose**: Introduce brand and showcase featured products

**Sections**:
1. **Hero Section**
   - Full-width background image with overlay
   - Brand name and tagline in large typography
   - Call-to-action button to shop

2. **Marquee Banner**
   - Scrolling promotional messages
   - Free shipping offer
   - Limited edition announcements

3. **Featured Products**
   - Grid layout (6 products)
   - Mix of limited edition and regular perfumes
   - Product images, names, prices
   - "Add to Cart" functionality

4. **Promotional Section**
   - Limited time offer highlight
   - Discount information
   - Call-to-action button

5. **Footer**
   - Brand description
   - Navigation links
   - Customer service information
   - Payment methods

### 2.2 Shop Page (shop.html)
**Purpose**: Display complete product catalog

**Features**:
- All 10 perfumes displayed in grid layout
- Product information:
  - Product name (bilingual)
  - Description
  - Fragrance notes
  - Price in NTD
  - Limited edition badge
- Add to cart functionality
- Responsive grid layout

### 2.3 Brand Page (about.html)
**Purpose**: Tell brand story and communicate values

**Sections**:
1. **Brand Story**
   - Two-column layout
   - Brand image
   - Company history and philosophy
   - Founding story

2. **Brand Values**
   - Three-card layout
   - Quality commitment
   - Craftsmanship excellence
   - Sustainability practices

### 2.4 Cart & Checkout Page (cart.html)
**Purpose**: Manage cart and complete purchase

**Sections**:
1. **Shopping Cart View**
   - Cart items list with images
   - Quantity controls (+/-)
   - Remove item option
   - Subtotal calculation
   - Shipping cost (free over NT$3000)
   - Total amount

2. **Checkout View**
   - Pre-filled user information
   - Payment details display
   - Order summary
   - Confirm purchase button

---

## 3. Design Style

### 3.1 Visual Identity
**Brand Aesthetic**: Luxury Minimalist
- Clean, spacious layouts
- High-quality product photography
- Elegant typography
- Sophisticated color palette

### 3.2 Color Palette
```
Primary Colors:
- Background: #FAF9F6 (Off-white, warm)
- Surface: #FFFFFF (Pure white)
- Primary: #1A1A1C (Near-black)
- Primary Hover: #333333 (Dark grey)

Secondary Colors:
- Secondary: #8C7B6C (Warm taupe)
- Accent: #6E3B3B (Burgundy)
- Border: #E5E0D8 (Light beige)

Text Colors:
- Main: #1A1A1C (Dark)
- Muted: #666666 (Grey)
- Inverse: #FFFFFF (White on dark)
```

### 3.3 Typography
**Font Families**:
- **Headings**: Cormorant Garamond (Serif)
  - Weights: 300 (Light), 400 (Regular), 600 (Semi-bold)
  - Usage: All H1-H6, brand name
  - Characteristics: Elegant, timeless, luxurious

- **Body Text**: Outfit (Sans-serif)
  - Weights: 300 (Light), 400 (Regular)
  - Usage: Paragraphs, buttons, labels
  - Characteristics: Modern, clean, readable

**Type Scale**:
- H1: 3rem - 6rem (responsive)
- H2: 2.5rem - 4rem
- H3: 1.5rem - 1.75rem
- Body: 0.95rem - 1.1rem
- Small: 0.75rem - 0.85rem

### 3.4 Layout Principles
1. **Generous Spacing**: 
   - Section padding: 6rem vertical
   - Element gaps: 2-4rem
   - Breathing room around content

2. **Grid Systems**:
   - Bento grid for product displays
   - Responsive columns (auto-fill, minmax)
   - Consistent gap spacing

3. **Visual Hierarchy**:
   - Large hero typography
   - Clear section headings
   - Subtle dividers and borders
   - Strategic use of white space

### 3.5 UI Components
**Buttons**:
- Primary: Dark background, white text
- Secondary: Outlined with border
- Hover states: Subtle color shift + transform
- Border radius: 4px (minimal rounding)

**Cards**:
- White background
- 1px subtle borders
- Hover effect: Lift with shadow
- Image zoom on hover

**Navigation**:
- Glassmorphism effect
- Backdrop blur (24px)
- Sticky positioning
- Transparent white background

**Badges**:
- Limited edition: Burgundy accent color
- Cart badge: Red with white text
- Rounded corners, small typography

### 3.6 Animations & Interactions
- Fade-in on page load
- Smooth hover transitions (0.3s ease)
- Image zoom on card hover (scale 1.05)
- Button lift on hover (translateY -2px)
- Toast notifications for user feedback
- Smooth scrolling

---

## 4. Target Audience

### 4.1 Primary Demographics
**Age Range**: 25-45 years old
**Gender**: All genders (slight skew toward women 60%, men 40%)
**Income Level**: Middle to upper-middle class (Annual income NT$ 800,000+)
**Education**: College-educated, professionals
**Location**: Urban areas in Taiwan (Taipei, Taichung, Kaohsiung)

### 4.2 Psychographics
**Lifestyle**:
- Appreciate minimalist aesthetics
- Value quality over quantity
- Conscious consumers (sustainability-minded)
- Interested in luxury goods
- Active on social media

**Values**:
- Authenticity and craftsmanship
- Timeless design over trends
- Personal expression through scent
- Environmental responsibility
- Exclusivity and uniqueness

**Shopping Behavior**:
- Research products before purchase
- Willing to invest in premium items
- Influenced by brand story and values
- Appreciate detailed product information
- Expect seamless online experience

### 4.3 User Personas

**Persona 1: "The Minimalist Professional"**
- Name: Emily, 32
- Occupation: Marketing Director
- Income: NT$ 1,200,000/year
- Needs: Signature scent for professional settings
- Pain Points: Too many choices, overwhelming options
- Motivation: Find a refined, understated fragrance

**Persona 2: "The Collector"**
- Name: David, 38
- Occupation: Architect
- Income: NT$ 1,500,000/year
- Needs: Unique, limited edition pieces
- Pain Points: Mass-market fragrances lack character
- Motivation: Own exclusive, artisanal perfumes

**Persona 3: "The Conscious Consumer"**
- Name: Sophia, 28
- Occupation: Environmental Consultant
- Income: NT$ 900,000/year
- Needs: Sustainable, ethical luxury products
- Pain Points: Can't find eco-friendly premium brands
- Motivation: Support brands aligned with values

---

## 5. Technical Implementation

### 5.1 File Structure
```
renzscents_website/
├── index.html          # Home page
├── shop.html           # Product catalog
├── about.html          # Brand story
├── cart.html           # Shopping cart & checkout
├── style.css           # All styling
├── script.js           # Interactive functionality
├── products.js         # Product data
├── README.md           # Documentation
└── website_url.txt     # URL information
```

### 5.2 Key Features Implementation

**Bilingual Support**:
- Data attributes for translations (data-lang-en, data-lang-zh)
- JavaScript toggle function
- LocalStorage for language persistence
- All text content duplicated in both languages

**Shopping Cart**:
- LocalStorage for cart persistence
- Add/remove items
- Quantity management
- Real-time price calculations
- Shipping threshold (free over NT$3000)

**User Session**:
- Pre-logged in dummy user
- User information display
- Pre-filled checkout details

**Responsive Design**:
- Mobile-first approach
- Breakpoints: 640px, 968px
- Flexible grid layouts
- Touch-friendly buttons

### 5.3 Browser Compatibility
- Chrome 90+ ✓
- Firefox 88+ ✓
- Safari 14+ ✓
- Edge 90+ ✓
- Opera 76+ ✓

---

## 6. Marketing Strategy

### 6.1 Promotional Activities

**Limited Time Offers**:
- 15% discount on Limited Edition perfumes
- Seasonal promotional campaigns
- Flash sales for select products

**Shipping Incentives**:
- Free shipping on orders over NT$ 3,000
- Standard shipping: NT$ 150
- Encourages higher cart values

**Limited Edition Strategy**:
- Creates urgency and scarcity
- Higher price point (NT$ 4,500-5,000)
- Exclusive product badges
- Featured prominently on site

### 6.2 Advertising Slogans
**Primary Tagline**: "The Essence of Elegance" / "雅緻之髓"

**Supporting Messages**:
- "Crafting timeless fragrances"
- "Minimalist luxury for the modern soul"
- "Limited Edition Drops"
- "Free Shipping on orders over NT$ 3000"

**Product-Specific**:
- Midnight Rose: "A dark, seductive blend"
- Golden Iris: "Rare iris pallida with gold dust"
- Royal Oud: "Majestic agarwood blended with exotic spices"

### 6.3 Content Marketing
**Brand Storytelling**:
- Founder's vision and inspiration
- Craftsmanship and ingredient sourcing
- Behind-the-scenes content
- Sustainability commitments

**Educational Content**:
- Fragrance notes explained
- How to choose a perfume
- Scent layering techniques
- Perfume care and storage

### 6.4 Social Proof Elements
- "Featured Collection" designation
- Limited edition badges
- Quality assurance messaging
- Payment method trust signals

---

## 7. Product Information

### 7.1 Product Range Overview
**Total Products**: 10 perfumes
**Price Range**: NT$ 1,200 - 5,000
**Categories**: Limited Edition (3) + Regular Collection (7)

### 7.2 Limited Edition Products

**1. Midnight Rose (午夜玫瑰)**
- Price: NT$ 4,500
- Description: A dark, seductive blend of Turkish rose and oud
- Notes: 
  - Top: Turkish Rose, Black Pepper
  - Heart: Oud, Saffron
  - Base: Amber, Patchouli
- Target: Evening wear, special occasions

**2. Golden Iris (黃金鳶尾)**
- Price: NT$ 5,000
- Description: Rare iris pallida with saffron and gold dust
- Notes:
  - Top: Saffron, Aldehydes
  - Heart: Iris Pallida, Violet
  - Base: Cashmere Wood, Musk
- Target: Luxury seekers, collectors

**3. Royal Oud (皇家沉香)**
- Price: NT$ 4,800
- Description: Majestic agarwood with exotic spices
- Notes:
  - Top: Cardamom, Pink Pepper
  - Heart: Agarwood (Oud), Rose
  - Base: Patchouli, Leather
- Target: Oud enthusiasts, connoisseurs

### 7.3 Regular Collection Products

**4. Oceanic Breeze (海洋微風)**
- Price: NT$ 1,800
- Description: Fresh sea salt, bergamot, and driftwood
- Target: Daily wear, summer scent

**5. Amber Velvet (琥珀絲絨)**
- Price: NT$ 3,200
- Description: Warm amber wrapped in vanilla and sandalwood
- Target: Fall/winter, cozy occasions

**6. Minimalist Musk (極簡麝香)**
- Price: NT$ 2,400
- Description: Clean white musk with crisp cotton
- Target: Minimalists, office wear

**7. Citrus Bloom (柑橘綻放)**
- Price: NT$ 1,500
- Description: Vibrant neroli, mandarin, and jasmine
- Target: Spring/summer, energizing

**8. Smoked Leather (煙燻皮革)**
- Price: NT$ 3,800
- Description: Rich leather, tobacco leaves, cedarwood
- Target: Masculine/unisex, bold wearers

**9. Spring Dew (春露)**
- Price: NT$ 1,200
- Description: Light lily of the valley with morning dew
- Target: Delicate, daytime scent

**10. Velvet Fig (絲絨無花果)**
- Price: NT$ 2,200
- Description: Sweet Mediterranean fig with patchouli
- Target: Fruity gourmand lovers

### 7.4 Product Features Structure
Each product includes:
- Bilingual name (English/Chinese)
- Price in NTD
- Detailed description
- Fragrance pyramid (Top/Heart/Base notes)
- High-quality product image
- Limited edition badge (if applicable)
- Add to cart functionality

---

## 8. User Experience Flow

### 8.1 Homepage Journey
1. **Landing**: User sees hero section with brand message
2. **Engagement**: Scrolls to featured products
3. **Discovery**: Views 6 curated perfumes
4. **Action**: Clicks "Add to Cart" or "View All Products"
5. **Awareness**: Sees promotional offer
6. **Decision**: Chooses to shop or learn more about brand

### 8.2 Shopping Flow
1. **Browse**: Views all products on shop page
2. **Select**: Clicks "Add to Cart" on desired items
3. **Feedback**: Toast notification confirms addition
4. **Cart Badge**: Updates showing item count
5. **Continue**: Can add more items or proceed to cart
6. **Checkout**: Reviews items, adjusts quantities
7. **Payment**: Sees pre-filled user/payment details
8. **Confirm**: Clicks "Confirm Purchase"
9. **Success**: Toast confirmation, redirects to home

### 8.3 Language Toggle Flow
1. **Notice**: User sees language button (EN/中文)
2. **Click**: Toggles language
3. **Update**: All text content switches instantly
4. **Persist**: Language preference saved to LocalStorage
5. **Consistent**: Language choice maintained across pages

### 8.4 Mobile Experience
1. **Responsive Nav**: Menu adapts to smaller screen
2. **Touch Targets**: Buttons sized for finger taps
3. **Readable Text**: Typography scales appropriately
4. **Grid Adapt**: Product grid becomes single column
5. **Performance**: Fast loading with optimized images

---

## Conclusion

This RenzScents website architecture combines luxury branding with modern minimalist design to create an engaging e-commerce experience. The site successfully showcases 10 unique perfume products with complete information, compelling marketing content, and a seamless shopping flow.

**Key Success Factors**:
✓ Clear brand identity and visual consistency
✓ Complete product information with bilingual support
✓ Intuitive navigation and user experience
✓ Effective marketing and promotional strategies
✓ Functional shopping cart and checkout process
✓ Responsive design for all devices
✓ Sustainability and quality messaging
✓ Pre-logged dummy account for easy testing

The website is ready for deployment and meets all submission requirements including product information, company introduction, marketing content, and customer service details.
