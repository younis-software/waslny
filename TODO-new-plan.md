# Make tanker.html, water.html, fuel.html LIKE gas.html + ALL GPS Features

**Master Template:** gas.html (GPS section, leaflet, gps-fixed.js, detectMyLocation)

**Files to Update:** 
1. fuel.html
2. water.html  
3. tanker.html

**Per File Changes:**
```
1. Header: Update active nav link
2. CSS: Gas red theme → service color (orange/blue/blue)
3. Form: Add GPS section between type/qty and summary
4. JS: 
   - Add GPS scripts (leaflet, gps-fixed.js, location-functions.js)
   - Add detectMyLocation() call
   - handleSubmit: Add street,buildingNo,lat,lng to orderData
   - updateSummary: Service-specific
5. Icons/text: Service-specific (fa-oil-can/fa-tint/fa-truck-monster)
6. serviceType: 'وقود'/'مياه'/'صهريج'
```

**Step-by-Step:**
```
1. [ ] Backup all 3 files → *.backup
2. [ ] Update fuel.html (orange fuel theme + GPS)
3. [ ] Update water.html (blue water theme + GPS)
4. [ ] Update tanker.html (blue tanker theme + GPS)
5. [ ] Test GPS detection on all pages
6. [ ] Test order submit with location data
7. [ ] Complete ✅
```

**Progress: 0/7**

