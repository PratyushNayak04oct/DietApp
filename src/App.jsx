import { useState, useEffect, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const DAYS = [
  {day:1,theme:"Fresh Start",meals:[
    {type:"breakfast",name:"Muesli Power Bowl",ingredients:"80g muesli · 150g low-fat curd · 1 banana (sliced) · 10 almonds · 1 tbsp flaxseeds",prep:"Mix muesli with curd. Top with banana slices, crushed almonds and flaxseeds. No added sugar.",cal:520,pro:22,carb:72,fat:14},
    {type:"lunch",name:"Multigrain Roti + Chicken Curry + Dal",ingredients:"3 multigrain rotis · 150g chicken (boneless) · 100g toor dal · 1 cup salad (cucumber, tomato, onion) · 1 tsp ghee on dal",prep:"Make chicken curry with onion-tomato masala, minimal oil. Pressure cook toor dal with turmeric and tadka of cumin, garlic. Serve with fresh salad.",cal:680,pro:52,carb:78,fat:18},
    {type:"dinner",name:"Rice + Palak Paneer + Raita",ingredients:"100g raw rice (cooked) · 100g paneer · 2 cups spinach (palak) · 100g curd for raita · cucumber",prep:"Make palak paneer: blanch palak, blend to paste, cook with paneer cubes and spices. Raita: beat curd with grated cucumber, cumin, salt.",cal:640,pro:30,carb:82,fat:20}
  ]},
  {day:2,theme:"Protein Push",meals:[
    {type:"breakfast",name:"Besan Chilla + Boiled Eggs",ingredients:"100g besan · 1 onion (chopped) · 1 tomato · 2 green chillies · 2 boiled eggs · 1 apple",prep:"Mix besan with chopped vegetables, water, salt and spices to batter. Cook 3 thin chillas on non-stick pan with minimal oil. Serve with boiled eggs.",cal:490,pro:30,carb:58,fat:14},
    {type:"lunch",name:"Sattu Paratha + Chole + Sabzi",ingredients:"2 sattu parathas (150g sattu stuffing) · 200g chole · 1 cup seasonal vegetable sabzi · onion-lemon salad",prep:"Knead multigrain atta. Stuff with sattu mixed with onion, ginger, green chilli. Cook on tawa. Chole: soak overnight, pressure cook with masala.",cal:720,pro:35,carb:105,fat:20},
    {type:"dinner",name:"Multigrain Roti + Egg Curry + Palak",ingredients:"2 multigrain rotis · 3 eggs · 1 cup palak sabzi · 100g curd (raita)",prep:"Egg curry: boil eggs, make onion-tomato gravy, add eggs. Palak: stir fry with garlic, mustard seeds, minimal oil.",cal:580,pro:32,carb:62,fat:22}
  ]},
  {day:3,theme:"Sea & Greens",meals:[
    {type:"breakfast",name:"Poha with Vegetables + Sprouts",ingredients:"100g poha · ½ cup sprouted moong · 1 onion · 1 tomato · curry leaves · 1 orange",prep:"Rinse poha, let it soften. Temper mustard, curry leaves, onion. Add vegetables and poha, season. Top with sprouts and lemon juice. Eat orange separately.",cal:460,pro:16,carb:80,fat:8},
    {type:"lunch",name:"Rice + Fish Curry + Chana Dal",ingredients:"120g raw rice · 200g fish (rohu/tilapia) · 100g chana dal · 1 cup salad",prep:"Fish curry: marinate fish with turmeric and chilli, cook in onion-tomato-ginger gravy. Chana dal: pressure cook with tadka of mustard, cumin, dried red chilli.",cal:700,pro:55,carb:88,fat:18},
    {type:"dinner",name:"Multigrain Roti + Soya Chunks Curry",ingredients:"2 multigrain rotis · 80g dry soya chunks · 1 cup vegetables · 100g curd",prep:"Soya chunks: soak in hot water 20 mins, squeeze water out. Cook in onion-tomato masala with peas. Serve with curd raita.",cal:580,pro:38,carb:70,fat:16}
  ]},
  {day:4,theme:"Comfort & Carbs",meals:[
    {type:"breakfast",name:"Sooji Upma + Curd",ingredients:"80g sooji (semolina) · 1 onion · 1 carrot · green peas · curry leaves · 150g curd · 1 guava",prep:"Roast sooji. Temper mustard, curry leaves, onion, carrot, peas. Add water and roasted sooji, cook till thick. Serve with curd.",cal:480,pro:18,carb:82,fat:10},
    {type:"lunch",name:"Multigrain Roti + Paneer Bhurji + Dal",ingredients:"3 rotis · 150g paneer (crumbled) · 100g toor dal · 1 cup seasonal sabzi · salad",prep:"Paneer bhurji: sauté onion-capsicum-tomato, crumble paneer in, season with spices. Dal tadka with ghee, cumin, garlic.",cal:680,pro:42,carb:78,fat:26},
    {type:"dinner",name:"Rice + Matar Aloo + Raita",ingredients:"100g rice · 1 potato · ½ cup matar (peas) · 100g curd · cucumber",prep:"Matar aloo: cook potato and peas in minimal oil with cumin, turmeric, coriander. Keep it dry. Simple raita with curd + cucumber + cumin.",cal:560,pro:18,carb:96,fat:10}
  ]},
  {day:5,theme:"Egg Power Day",meals:[
    {type:"breakfast",name:"Egg Omelette + Multigrain Roti",ingredients:"3 eggs · 1 onion · tomato · capsicum · 2 multigrain rotis · 1 papaya (150g)",prep:"Beat 3 eggs with vegetables and spices. Make omelette on non-stick pan with ½ tsp oil. Serve with warm rotis and papaya on side.",cal:510,pro:30,carb:52,fat:18},
    {type:"lunch",name:"Rice + Chana Dal + Chicken Curry",ingredients:"120g rice · 100g chana dal · 150g chicken · 1 cup mixed salad",prep:"Chana dal with amchur and ginger. Chicken curry with minimal oil in onion-tomato-garam masala base. Pressure cook chicken for tenderness.",cal:710,pro:56,carb:90,fat:18},
    {type:"dinner",name:"Multigrain Roti + Rajma + Raita",ingredients:"2 rotis · 100g dry rajma (kidney beans) · 100g curd · onion-tomato salad",prep:"Soak rajma overnight. Pressure cook 6–7 whistles. Make thick gravy with onion-tomato-spice base. Serve with raita.",cal:600,pro:28,carb:96,fat:12}
  ]},
  {day:6,theme:"Sattu Powerhouse",meals:[
    {type:"breakfast",name:"Sattu Shake + Almonds",ingredients:"60g sattu · 1 glass water · juice of ½ lemon · black salt · cumin · 10 almonds · 1 banana",prep:"Mix sattu in water with lemon juice, black salt and roasted cumin. Shake well or blend. Eat soaked almonds alongside banana.",cal:490,pro:22,carb:74,fat:12},
    {type:"lunch",name:"Multigrain Roti + Toor Dal + Fish",ingredients:"3 rotis · 100g toor dal · 180g fish (grilled/curry) · 1 cup palak sabzi · salad",prep:"Grill fish with turmeric, lemon, chilli for lighter option. OR make simple fish curry. Toor dal with mustard-cumin tadka.",cal:700,pro:60,carb:80,fat:22},
    {type:"dinner",name:"Rice + Egg Bhurji + Sabzi",ingredients:"100g rice · 3 eggs · 1 cup cauliflower-peas sabzi · 100g curd",prep:"Egg bhurji: scramble eggs with onion-tomato-spices. Cauliflower sabzi with minimal oil. Serve with curd.",cal:570,pro:30,carb:78,fat:18}
  ]},
  {day:7,theme:"Week 1 Finale",meals:[
    {type:"breakfast",name:"Muesli + Walnuts + Curd + Fruit",ingredients:"80g muesli · 4–5 walnuts · 150g curd · 1 apple or seasonal fruit · 1 tsp honey",prep:"Layer muesli with curd. Add crushed walnuts. Top with sliced apple and a drizzle of raw honey. Let sit 5 mins before eating.",cal:530,pro:20,carb:72,fat:18},
    {type:"lunch",name:"Rice + Chole + Seasonal Sabzi",ingredients:"120g rice · 100g dry chole · 1 cup mixed vegetable sabzi · salad · lemon",prep:"Soak chole overnight, pressure cook. Make tangy masala with onion-tomato-amchur-garam masala. Serve with seasonal sabzi.",cal:690,pro:32,carb:115,fat:12},
    {type:"dinner",name:"Multigrain Roti + Palak Chicken",ingredients:"2 rotis · 150g chicken · 2 cups spinach · 100g curd raita",prep:"Palak chicken: cook chicken in spinach-based gravy. Blend palak with minimal cream-free base, add cooked chicken pieces.",cal:590,pro:48,carb:56,fat:20}
  ]},
  {day:8,theme:"New Week Energy",meals:[
    {type:"breakfast",name:"Oats Porridge + Boiled Eggs",ingredients:"80g rolled oats · 300ml low-fat milk · 2 boiled eggs · 1 banana · ½ tsp cinnamon",prep:"Cook oats in milk stirring continuously. Add cinnamon. Top with sliced banana. Eat boiled eggs alongside.",cal:520,pro:26,carb:74,fat:14},
    {type:"lunch",name:"Multigrain Roti + Dal Tadka + Fish",ingredients:"3 rotis · 100g toor dal · 180g fish · 1 cup methi/palak sabzi · salad",prep:"Dal tadka: pressure cook dal, finish with ghee tadka of garlic-cumin. Steam or grill fish with minimal spices.",cal:690,pro:58,carb:78,fat:22},
    {type:"dinner",name:"Rice + Palak Paneer + Raita",ingredients:"100g rice · 100g paneer · 2 cups palak · 100g curd",prep:"Same as Day 1 dinner. Palak paneer with minimal cream. Fresh raita.",cal:640,pro:30,carb:82,fat:20}
  ]},
  {day:9,theme:"Legume Love",meals:[
    {type:"breakfast",name:"Sooji Chilla + Curd",ingredients:"80g sooji · 1 cup vegetables (onion, carrot, capsicum) · 100g curd · 1 banana",prep:"Make batter with sooji, chopped vegetables, water, spices. Cook thin pancakes on non-stick. Serve with curd.",cal:470,pro:18,carb:82,fat:8},
    {type:"lunch",name:"Sattu Paratha + Chole + Raita",ingredients:"2 sattu parathas · 200g chole · 100g curd raita · salad",prep:"Sattu parathas with onion-chilli filling. Cook on tawa with minimal oil. Chole in thick spicy gravy.",cal:720,pro:36,carb:108,fat:18},
    {type:"dinner",name:"Multigrain Roti + Palak Dal + Chicken",ingredients:"2 rotis · 100g toor dal + handful palak · 100g chicken (dry sabzi style) · salad",prep:"Palak dal: cook toor dal with blanched spinach. Chicken tikka style: marinate and bake/grill with curd and spices.",cal:600,pro:50,carb:66,fat:18}
  ]},
  {day:10,theme:"Cauliflower Day",meals:[
    {type:"breakfast",name:"Poha with Sprouts + Apple",ingredients:"100g poha · ½ cup moong sprouts · 1 onion · tomato · 1 apple · lemon",prep:"Standard poha with mustard-curry leaf tadka, vegetables. Top with sprouts and lemon. Eat apple fresh.",cal:450,pro:15,carb:84,fat:7},
    {type:"lunch",name:"Rice + Toor Dal + Gobi Sabzi",ingredients:"120g rice · 100g toor dal · 300g cauliflower · 1 potato · 1 cup salad",prep:"Aloo gobi: cumin-tempered dry sabzi with cauliflower and potato, turmeric, coriander. Dal with mustard tadka and lemon.",cal:650,pro:28,carb:118,fat:12},
    {type:"dinner",name:"Multigrain Roti + Paneer Tikka + Raita",ingredients:"2 rotis · 150g paneer · curd marinade · 100g raita · salad",prep:"Paneer tikka: marinate paneer in curd+spice, cook in oven or non-stick grill pan. Serve with mint-curd raita.",cal:590,pro:34,carb:62,fat:26}
  ]},
  {day:11,theme:"Muscle Monday",meals:[
    {type:"breakfast",name:"Muesli Bowl + Walnuts",ingredients:"80g muesli · 150g curd · 4 walnuts · 1 papaya · 1 tbsp flaxseeds",prep:"Layer muesli and curd. Top with crushed walnuts, flaxseeds. Eat papaya as side.",cal:520,pro:20,carb:72,fat:18},
    {type:"lunch",name:"Multigrain Roti + Chicken + Sabzi + Dal",ingredients:"3 rotis · 150g chicken curry · 100g dal · 1 cup seasonal sabzi · salad",prep:"Chicken curry with ginger-garlic paste, onion-tomato base. Dal with garlic tadka. Sabzi with minimal oil.",cal:700,pro:54,carb:80,fat:20},
    {type:"dinner",name:"Rice + Soya Chunk Masala + Dal",ingredients:"100g rice · 80g soya chunks · 100g chana dal · 100g curd",prep:"Soya chunk masala: rich onion-tomato gravy with soaked soya chunks. Chana dal simple tadka.",cal:590,pro:42,carb:86,fat:14}
  ]},
  {day:12,theme:"Fish Friday Feel",meals:[
    {type:"breakfast",name:"Besan Chilla + Egg Whites",ingredients:"80g besan · 3 egg whites · onion-tomato-capsicum mix · 1 guava",prep:"Mix egg whites into besan batter with vegetables. Cook thicker chillas on non-stick. Guava on the side.",cal:450,pro:30,carb:52,fat:8},
    {type:"lunch",name:"Rice + Dal + Fish Curry",ingredients:"120g rice · 100g chana dal · 180g fish · 1 cup sabzi · salad",prep:"Fish curry in mustard-based Bengali style or simple tomato gravy. Dal with mustard seeds tadka. Light and protein-rich.",cal:700,pro:58,carb:88,fat:20},
    {type:"dinner",name:"Multigrain Roti + Matar Paneer",ingredients:"2 rotis · 100g paneer · ½ cup matar · 100g curd raita",prep:"Matar paneer: peas and paneer in lightly spiced onion-tomato gravy. No heavy cream.",cal:580,pro:30,carb:72,fat:22}
  ]},
  {day:13,theme:"Rajma Power",meals:[
    {type:"breakfast",name:"Egg Omelette + Poha",ingredients:"2 eggs · ½ cup vegetables · 60g poha · 1 orange",prep:"Make 2-egg omelette. Separately make small portion poha with tempered vegetables. Orange after breakfast.",cal:490,pro:24,carb:62,fat:14},
    {type:"lunch",name:"Multigrain Roti + Rajma + Sabzi",ingredients:"3 rotis · 100g dry rajma · 1 cup palak/methi sabzi · salad",prep:"Rajma: soak overnight, pressure cook. Thick onion-tomato-cream free gravy. Rajma is high protein and filling.",cal:680,pro:34,carb:108,fat:14},
    {type:"dinner",name:"Rice + Palak Chicken + Raita",ingredients:"100g rice · 150g chicken · 2 cups palak · 100g curd",prep:"Same as Day 7 dinner but can vary spice profile. Serve with cumin raita.",cal:600,pro:48,carb:68,fat:20}
  ]},
  {day:14,theme:"Week 2 Close",meals:[
    {type:"breakfast",name:"Sooji Upma + Boiled Egg",ingredients:"80g sooji · vegetables · 1 boiled egg · 100g curd · 1 banana",prep:"Classic upma with carrots, peas, onion, curry leaf tadka. Add lemon. Boiled egg and banana on side.",cal:510,pro:20,carb:84,fat:10},
    {type:"lunch",name:"Rice + Chana Dal + Seasonal Sabzi",ingredients:"120g rice · 100g chana dal · 1 cup sabzi · salad · 1 tsp ghee",prep:"Chana dal with amchur, ginger. Sabzi: any seasonal available. Use minimal oil.",cal:650,pro:28,carb:115,fat:12},
    {type:"dinner",name:"Multigrain Roti + Soya Bhurji + Dal",ingredients:"2 rotis · 80g soya chunks (shredded) · 100g toor dal · 100g curd",prep:"Soya bhurji: shred soaked soya, cook with onion-tomato-capsicum and spices like egg bhurji. Serve with dal.",cal:580,pro:40,carb:72,fat:16}
  ]},
  {day:15,theme:"Midpoint Reset",meals:[
    {type:"breakfast",name:"Muesli + Almonds + Curd",ingredients:"80g muesli · 10 almonds · 150g curd · 1 apple · 1 tsp chia seeds",prep:"Layer and top as usual. Soak almonds overnight for better absorption. Chia seeds add fiber.",cal:530,pro:20,carb:74,fat:16},
    {type:"lunch",name:"Multigrain Roti + Chicken + Dal",ingredients:"3 rotis · 150g chicken curry · 100g toor dal · 1 cup sabzi · salad",prep:"Classic chicken curry, lighter style with less oil. Dal with garlic-mustard tadka.",cal:700,pro:54,carb:80,fat:20},
    {type:"dinner",name:"Rice + Grilled Fish + Palak",ingredients:"100g rice · 180g fish (grilled) · 1 cup palak sabzi · 100g curd",prep:"Grill fish with minimal oil, lemon, turmeric, chilli. Palak stir-fried with garlic.",cal:640,pro:52,carb:72,fat:18}
  ]},
  {day:16,theme:"Egg Masala Day",meals:[
    {type:"breakfast",name:"Besan Chilla + 2 Eggs + Papaya",ingredients:"80g besan · 2 eggs · onion-tomato filling · 150g papaya",prep:"Make besan chillas. Separately scramble 2 eggs. Eat fresh papaya after.",cal:480,pro:28,carb:54,fat:14},
    {type:"lunch",name:"Sattu Paratha + Paneer Sabzi",ingredients:"2 sattu parathas · 150g paneer · vegetables · 100g curd",prep:"Paneer sabzi: dry-style with capsicum, onion, tomato and garam masala. Sattu parathas provide slow-release energy.",cal:720,pro:42,carb:96,fat:26},
    {type:"dinner",name:"Rice + Egg Masala + Lauki Sabzi",ingredients:"100g rice · 3 eggs · 1 cup lauki (bottle gourd) sabzi · 100g curd",prep:"Egg masala: boil eggs, cook in spicy onion-tomato gravy. Lauki sabzi is light and high water content.",cal:570,pro:30,carb:80,fat:18}
  ]},
  {day:17,theme:"Fiber Boost",meals:[
    {type:"breakfast",name:"Poha + Sprouts + Orange",ingredients:"100g poha · ½ cup mixed sprouts · 1 onion · curry leaves · 1 orange",prep:"Poha with sprouts stirred in at end to retain nutrients. Season with lemon, coriander. Orange post-breakfast.",cal:450,pro:16,carb:82,fat:7},
    {type:"lunch",name:"Multigrain Roti + Toor Dal + Cauliflower",ingredients:"3 rotis · 100g toor dal · 300g cauliflower · 100g peas · salad",prep:"Gobi-matar sabzi: dry style with cumin-coriander. Dal with ghee tadka. Wholesome and filling.",cal:640,pro:28,carb:110,fat:14},
    {type:"dinner",name:"Rice + Soya Chunk Curry + Palak",ingredients:"100g rice · 80g soya chunks · 2 cups palak · 100g curd",prep:"Soya chunks in thin palak-based gravy. Rich in iron and protein. Raita with cumin.",cal:580,pro:40,carb:80,fat:14}
  ]},
  {day:18,theme:"Fish Tuesday",meals:[
    {type:"breakfast",name:"Sooji Upma + Curd + Banana",ingredients:"80g sooji · 1 cup vegetables · 150g curd · 1 banana · curry leaves",prep:"Upma with vegetables. Curd tempered with mustard for a South Indian style dip/accompaniment.",cal:490,pro:18,carb:86,fat:10},
    {type:"lunch",name:"Rice + Chana Dal + Fish Curry",ingredients:"120g rice · 100g chana dal · 180g fish · 1 cup sabzi · salad",prep:"Fish in mustard-tomato gravy. Chana dal with cumin-coriander seasoning. Fresh salad.",cal:700,pro:58,carb:86,fat:20},
    {type:"dinner",name:"Multigrain Roti + Chicken + Dal",ingredients:"2 rotis · 150g chicken dry sabzi · 100g dal · 100g curd",prep:"Chicken cooked as a dry bhuna style for dinner. Less gravy, more spiced. Dal simple.",cal:600,pro:50,carb:66,fat:20}
  ]},
  {day:19,theme:"Paneer Wednesday",meals:[
    {type:"breakfast",name:"3-Egg Omelette + Multigrain Roti",ingredients:"3 eggs · 1 onion · tomato · capsicum · 2 rotis · 1 guava",prep:"Full vegetable omelette. Warm rotis from tawa. Guava high in Vitamin C and fiber.",cal:510,pro:30,carb:52,fat:18},
    {type:"lunch",name:"Sattu + Paneer Curry + Sabzi",ingredients:"Sattu paratha (2) · 150g paneer · 1 cup mixed sabzi · 100g curd",prep:"Paneer in a light tomato-onion gravy. Sattu paratha as energy base. Mixed sabzi seasonal.",cal:720,pro:42,carb:96,fat:26},
    {type:"dinner",name:"Rice + Matar + Toor Dal + Raita",ingredients:"100g rice · ½ cup matar · 100g toor dal · 100g curd",prep:"Matar pulao-style or simple matar sabzi. Dal with garlic tadka. Raita.",cal:560,pro:22,carb:98,fat:10}
  ]},
  {day:20,theme:"Rajma Thursday",meals:[
    {type:"breakfast",name:"Muesli + Walnuts + Apple",ingredients:"80g muesli · 4 walnuts · 150g curd · 1 apple · 1 tbsp flaxseeds",prep:"Standard muesli bowl. Flaxseeds for omega-3. Apple for pectin fiber.",cal:520,pro:20,carb:72,fat:18},
    {type:"lunch",name:"Multigrain Roti + Rajma + Sabzi",ingredients:"3 rotis · 100g dry rajma · 1 cup sabzi · salad",prep:"Rajma with thick masala. Serve with seasonal sabzi and raw salad.",cal:680,pro:34,carb:110,fat:14},
    {type:"dinner",name:"Rice + Egg Curry + Palak",ingredients:"100g rice · 3 eggs (curry) · 2 cups palak · 100g curd",prep:"Egg curry in palak-based or tomato-based gravy. Palak stir fry.",cal:590,pro:30,carb:80,fat:20}
  ]},
  {day:21,theme:"3-Week Milestone",meals:[
    {type:"breakfast",name:"Besan Chilla + Boiled Eggs + Orange",ingredients:"100g besan · vegetables · 2 boiled eggs · 1 orange",prep:"Thick besan chillas with onion-tomato-capsicum. Boiled eggs alongside. Orange as natural vitamin C boost.",cal:480,pro:30,carb:54,fat:14},
    {type:"lunch",name:"Rice + Toor Dal + Chicken Curry",ingredients:"120g rice · 100g toor dal · 150g chicken · 1 cup salad",prep:"Toor dal: lemon-tempered with mustard-cumin. Chicken curry light style. Well-balanced protein meal.",cal:700,pro:54,carb:86,fat:20},
    {type:"dinner",name:"Multigrain Roti + Soya Paneer Bhurji + Raita",ingredients:"2 rotis · 50g soya chunks + 100g paneer (mixed) · 100g curd",prep:"Soya-paneer bhurji: shred soaked soya, crumble paneer, cook together with onion-tomato-spices. Power dinner.",cal:580,pro:44,carb:60,fat:24}
  ]},
  {day:22,theme:"Final Stretch Start",meals:[
    {type:"breakfast",name:"Poha + Sprouts + Papaya",ingredients:"100g poha · ½ cup sprouts · curry leaves · 1 tomato · 150g papaya",prep:"Poha with mustard-curry leaf tadka. Sprouts stirred in raw for nutrients. Papaya for enzymes.",cal:450,pro:16,carb:82,fat:7},
    {type:"lunch",name:"Multigrain Roti + Dal + Fish",ingredients:"3 rotis · 100g chana dal · 180g fish · 1 cup seasonal sabzi · salad",prep:"Chana dal with ginger-amchur. Fish in light tomato gravy. Seasonal sabzi.",cal:700,pro:58,carb:80,fat:22},
    {type:"dinner",name:"Rice + Palak Chicken",ingredients:"100g rice · 150g chicken · 2 cups palak · 100g curd",prep:"Palak chicken in creamy spinach base without actual cream. Use curd instead. Rich and filling.",cal:600,pro:48,carb:68,fat:22}
  ]},
  {day:23,theme:"Chole Power",meals:[
    {type:"breakfast",name:"Sooji Upma + Egg + Banana",ingredients:"80g sooji · vegetables · 1 egg (poached or boiled) · 1 banana",prep:"Upma with carrot-peas-onion. Add poached egg on top. Banana for quick energy.",cal:490,pro:20,carb:84,fat:10},
    {type:"lunch",name:"Sattu Paratha + Chole + Sabzi",ingredients:"2 sattu parathas · 200g chole · 1 cup sabzi · salad",prep:"Chole with tangy amchur-tamarind base. Sattu parathas for sustained energy.",cal:720,pro:36,carb:110,fat:18},
    {type:"dinner",name:"Multigrain Roti + Paneer + Dal",ingredients:"2 rotis · 150g paneer (sabzi) · 100g dal · 100g curd",prep:"Paneer in light gravy or dry style. Simple dal. Dinner lighter than lunch.",cal:590,pro:34,carb:66,fat:24}
  ]},
  {day:24,theme:"Cauliflower & Eggs",meals:[
    {type:"breakfast",name:"Muesli + Almonds + Curd",ingredients:"80g muesli · 10 almonds · 150g curd · 1 apple · chia seeds",prep:"Same as Day 15 breakfast. Consistent morning routine builds habit.",cal:530,pro:20,carb:74,fat:16},
    {type:"lunch",name:"Rice + Chana Dal + Cauliflower",ingredients:"120g rice · 100g chana dal · 300g gobi sabzi · salad",prep:"Gobi sabzi with jeera, turmeric, coriander. Chana dal. High fiber and carb meal.",cal:630,pro:28,carb:110,fat:12},
    {type:"dinner",name:"Multigrain Roti + Egg Curry + Sabzi",ingredients:"2 rotis · 3 eggs (curry) · 1 cup sabzi · 100g curd",prep:"Egg curry in medium-spiced onion-tomato gravy. Light vegetable sabzi.",cal:570,pro:30,carb:68,fat:18}
  ]},
  {day:25,theme:"Soya & Spinach",meals:[
    {type:"breakfast",name:"Besan Chilla + 2 Eggs + Guava",ingredients:"80g besan · 2 eggs (mixed into batter) · onion-tomato · 1 guava",prep:"Protein-rich chillas with egg baked in. Guava for Vitamin C.",cal:470,pro:28,carb:52,fat:14},
    {type:"lunch",name:"Multigrain Roti + Chicken + Dal",ingredients:"3 rotis · 150g chicken curry · 100g toor dal · salad",prep:"Bhuna chicken masala, dry style. Toor dal with ghee tadka.",cal:700,pro:54,carb:80,fat:20},
    {type:"dinner",name:"Rice + Soya Chunks + Palak",ingredients:"100g rice · 80g soya chunks · 2 cups palak · 100g curd",prep:"Same as Day 17 dinner. Soya-palak combo is powerful for muscle recovery.",cal:580,pro:40,carb:80,fat:14}
  ]},
  {day:26,theme:"Matar Paneer Day",meals:[
    {type:"breakfast",name:"Egg Omelette + Poha",ingredients:"2 eggs · vegetables · 60g poha · 1 orange",prep:"2-egg omelette with vegetables. Small portion light poha. Orange for Vitamin C.",cal:480,pro:22,carb:64,fat:14},
    {type:"lunch",name:"Rice + Toor Dal + Fish",ingredients:"120g rice · 100g toor dal · 180g fish curry · salad",prep:"Fish curry light style. Toor dal with mustard-garlic tadka.",cal:700,pro:58,carb:86,fat:20},
    {type:"dinner",name:"Multigrain Roti + Matar Paneer + Raita",ingredients:"2 rotis · 100g paneer · ½ cup matar · 100g curd",prep:"Classic matar paneer in medium-thick gravy. No heavy cream. Raita.",cal:580,pro:30,carb:72,fat:22}
  ]},
  {day:27,theme:"Sattu Day",meals:[
    {type:"breakfast",name:"Sooji Upma + Curd + Banana",ingredients:"80g sooji · 1 cup vegetables · 150g curd · 1 banana",prep:"Upma, curd, banana. Quick and easy. Banana boosts energy pre-workout.",cal:490,pro:18,carb:86,fat:10},
    {type:"lunch",name:"Sattu Shake + Roti + Paneer Bhurji",ingredients:"60g sattu shake · 2 multigrain rotis · 150g paneer bhurji · salad",prep:"Sattu as a liquid protein supplement alongside rotis and paneer. High protein meal.",cal:710,pro:44,carb:88,fat:24},
    {type:"dinner",name:"Rice + Chana Dal + Chicken",ingredients:"100g rice · 100g chana dal · 150g chicken (dry sabzi) · 100g curd",prep:"Chana dal with lemon. Chicken tikka-style dry sabzi. Light but protein-dense dinner.",cal:640,pro:52,carb:82,fat:20}
  ]},
  {day:28,theme:"Power Greens",meals:[
    {type:"breakfast",name:"Muesli + Walnuts + Apple",ingredients:"80g muesli · 4 walnuts · 150g curd · 1 apple · flaxseeds",prep:"Standard muesli bowl. Great anti-inflammatory breakfast.",cal:520,pro:20,carb:72,fat:18},
    {type:"lunch",name:"Multigrain Roti + Rajma + Sabzi",ingredients:"3 rotis · 100g dry rajma · 1 cup seasonal sabzi · salad",prep:"Rajma masala. Seasonal sabzi. Full vegetarian power meal.",cal:680,pro:34,carb:110,fat:14},
    {type:"dinner",name:"Rice + Egg Masala + Palak",ingredients:"100g rice · 3 eggs · 2 cups palak · 100g curd",prep:"Egg masala and palak sabzi together. Iron and protein combined.",cal:590,pro:30,carb:80,fat:20}
  ]},
  {day:29,theme:"Almost There",meals:[
    {type:"breakfast",name:"Besan Chilla + Boiled Eggs + Papaya",ingredients:"80g besan · vegetables · 2 boiled eggs · 150g papaya",prep:"Chilla with vegetables. Eggs. Papaya contains digestive enzyme papain.",cal:470,pro:28,carb:52,fat:14},
    {type:"lunch",name:"Rice + Dal + Fish Curry",ingredients:"120g rice · 100g toor dal · 180g fish · 1 cup sabzi · salad",prep:"Fish in light curry. Dal with cumin tadka. A powerful fat-loss meal.",cal:700,pro:58,carb:86,fat:20},
    {type:"dinner",name:"Multigrain Roti + Soya + Seasonal Sabzi",ingredients:"2 rotis · 80g soya chunks · 1 cup seasonal sabzi · 100g curd",prep:"Soya chunks in light masala. Seasonal sabzi. Raita.",cal:560,pro:36,carb:68,fat:14}
  ]},
  {day:30,theme:"30-Day Celebration!",meals:[
    {type:"breakfast",name:"Poha + Sprouts + Orange",ingredients:"100g poha · ½ cup mixed sprouts · vegetables · 1 orange",prep:"Celebrate with the breakfast you started with. Consistency wins!",cal:450,pro:16,carb:82,fat:7},
    {type:"lunch",name:"Multigrain Roti + Chicken Curry + Dal",ingredients:"3 rotis · 150g chicken curry · 100g toor dal · salad",prep:"Your classic power lunch. You've mastered these recipes in 30 days!",cal:700,pro:54,carb:80,fat:20},
    {type:"dinner",name:"Rice + Paneer + Palak + Raita",ingredients:"100g rice · 100g paneer · 2 cups palak · 100g curd raita",prep:"Palak paneer to celebrate. Take progress photos today and review your journey!",cal:640,pro:30,carb:82,fat:20}
  ]}
];

const WEEKS = [
  {num:1,label:"Week 1",range:[1,7]},
  {num:2,label:"Week 2",range:[8,14]},
  {num:3,label:"Week 3",range:[15,21]},
  {num:4,label:"Week 4 & 5",range:[22,30]}
];

const DRINK_ROUTINE = [
  {time:"Morning · 6:00–6:30 am", icon:"🍋", drink:"Lemon Honey Water", note:"1 glass warm water + juice of ½ lemon + 1 tsp raw honey. Boosts metabolism, aids digestion."},
  {time:"Morning · 6:45–7:00 am", icon:"🌿", drink:"Turmeric Jeera Water", note:"1 glass warm water + ½ tsp turmeric + ½ tsp cumin. Anti-inflammatory, fat-burning support."},
  {time:"Evening · 4:00–5:00 pm", icon:"🍵", drink:"Green Tea (unsweetened)", note:"1–2 cups plain green tea. Antioxidant-rich, boosts fat oxidation. No sugar or milk."},
  {time:"Throughout the Day", icon:"💧", drink:"Plain Water", note:"4–5 litres total including morning drinks. Drink 500 ml before each meal. Stay hydrated always."},
  {time:"Bedtime (Optional)", icon:"🥛", drink:"Haldi Doodh", note:"1 glass warm low-fat milk + ½ tsp turmeric + pinch of black pepper. Aids recovery."}
];

const ADD_ITEMS = [
  "Low-fat curd / dahi","Buttermilk (chaas)","Skim milk","Almonds (10–12/day)","Walnuts (4–5/day)",
  "Flaxseeds","Chia seeds","Sprouts (moong/chana)","Spinach (palak)","Methi (fenugreek)",
  "Lauki (bottle gourd)","Karela (bitter gourd)","Oats","Banana","Apple","Papaya","Guava",
  "Orange","Watermelon","Amla / Indian gooseberry","Coconut water","Olive oil / mustard oil",
  "Ghee (1 tsp/day max)","Rajma (kidney beans)","Green peas (matar)","Cucumber","Beetroot",
  "Carrot","Broccoli","Lemon","Cumin seeds","Turmeric","Ajwain (carom)"
];

const TIPS = [
  {
    icon:"⏰", title:"Meal Timing",
    items:["Breakfast: 7:30–8:30 am","Lunch: 12:30–1:30 pm","Dinner: 7:00–8:00 pm (before 8 pm)","No eating after 9 pm","Minimum 3 hrs gap before sleep"]
  },
  {
    icon:"🔥", title:"Cooking Guidelines",
    items:["Use mustard or olive oil (max 3–4 tsp/day)","Prefer steaming, boiling, grilling, baking","Avoid deep frying completely","Add 1 tsp ghee to dal only","Use non-stick pans to reduce oil"]
  },
  {
    icon:"💧", title:"Hydration Rules",
    items:["500 ml water before each meal","Sip water every 30–45 minutes","Avoid drinking during meals","Coconut water post-workout is ideal","Avoid sodas, juices, alcohol completely"]
  },
  {
    icon:"🏋️", title:"Exercise Notes",
    items:["Aim for 30–45 min walk daily to start","Add resistance training 3–4x per week","Eat protein-rich meal within 1hr post-workout","Avoid heavy meals pre-workout","Increase intensity gradually each week"]
  },
  {
    icon:"🚫", title:"Foods to Avoid",
    items:["White bread, maida products, biscuits","Fried foods (samosa, puri, pakoda)","Sugary drinks, fruit juices, soda","White sugar — use jaggery sparingly","Processed/packaged snacks, sweets","Full-fat dairy in excess"]
  },
  {
    icon:"✅", title:"Smart Habits",
    items:["Eat slowly, chew 20–25 times per bite","Use smaller plates to control portions","Meal prep on Sundays for the week","Track food in a diary or app (MyFitnessPal)","Sleep 7–8 hours — crucial for fat loss","Weigh yourself weekly, same time"]
  }
];

// ─── THEME CONFIG ─────────────────────────────────────────────────────────────

const themes = {
  light: {
    bg: "#F4F1EB", surface: "#FFFFFF", surfaceAlt: "#F8F6F0",
    border: "#E4E0D5", borderLight: "#EDE9E0",
    text: "#1C1A16", textMuted: "#6B6860", textSubtle: "#9E9C97",
    green: "#3B7A1A", greenBg: "#EBF4E3", greenMid: "#C5E0A8",
    blue: "#1A5FAA", blueBg: "#E6F0FA",
    amber: "#B8700F", amberBg: "#FDF0DC",
    coral: "#A33A1A", coralBg: "#FAECE5",
    teal: "#0E6B54", tealBg: "#E0F4EE",
    shadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)",
    shadowCard: "0 2px 8px rgba(0,0,0,0.07)",
  },
  dark: {
    bg: "#0F1009", surface: "#191C12", surfaceAlt: "#1F2318",
    border: "#2E3222", borderLight: "#252918",
    text: "#E8E5DC", textMuted: "#9A9A8A", textSubtle: "#6A6A5A",
    green: "#7EC850", greenBg: "#1A2A0E", greenMid: "#2A4A18",
    blue: "#6BAEE8", blueBg: "#0E1E30",
    amber: "#E8A84A", amberBg: "#281A06",
    coral: "#E87055", coralBg: "#2A1008",
    teal: "#4EC8A8", tealBg: "#081E18",
    shadow: "0 1px 3px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.2)",
    shadowCard: "0 2px 8px rgba(0,0,0,0.3)",
  }
};

// ─── PWA HOOKS ────────────────────────────────────────────────────────────────

/**
 * usePWAInstall — captures the beforeinstallprompt event so we can
 * show a custom "Add to Home Screen" banner at the right moment.
 */
function usePWAInstall() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Already running as installed PWA
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
      return;
    }

    const handler = (e) => {
      e.preventDefault();          // Don't show browser's mini-infobar
      setInstallPrompt(e);         // Save for later
    };

    window.addEventListener("beforeinstallprompt", handler);

    window.addEventListener("appinstalled", () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    });

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const triggerInstall = useCallback(async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") setIsInstalled(true);
    setInstallPrompt(null);
  }, [installPrompt]);

  return { installPrompt, isInstalled, triggerInstall };
}

/**
 * useOnlineStatus — tracks navigator.onLine and fires on change.
 */
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on  = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener("online",  on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online",  on);
      window.removeEventListener("offline", off);
    };
  }, []);

  return isOnline;
}

/**
 * usePWAUpdate — listens for the custom event fired by the SW registration
 * in index.html when a new service worker is waiting.
 */
function usePWAUpdate() {
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    const handler = () => setUpdateAvailable(true);
    window.addEventListener("pwa-update-available", handler);
    return () => window.removeEventListener("pwa-update-available", handler);
  }, []);

  const applyUpdate = useCallback(() => {
    // Tell the waiting SW to skip waiting, then reload
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (reg?.waiting) {
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
          reg.waiting.addEventListener("statechange", (e) => {
            if (e.target.state === "activated") window.location.reload();
          });
        } else {
          window.location.reload();
        }
      });
    } else {
      window.location.reload();
    }
  }, []);

  return { updateAvailable, applyUpdate };
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function mealIcon(type) {
  if (type === "breakfast") return "🌅";
  if (type === "lunch")     return "☀️";
  return "🌙";
}

function MacroCard({ label, value, unit, color, t }) {
  return (
    <div style={{
      background: t.surface, border: `1px solid ${t.border}`,
      borderRadius: 12, padding: "14px 16px", boxShadow: t.shadowCard,
    }}>
      <div style={{ fontSize: 10, color: t.textMuted, textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 6, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: "'Georgia', serif" }}>
        {value} <span style={{ fontSize: 13, color: t.textSubtle, fontWeight: 400 }}>{unit}</span>
      </div>
    </div>
  );
}

function MealBlock({ meal, t }) {
  const typeColor = meal.type === "breakfast" ? t.amber : meal.type === "lunch" ? t.green : t.blue;
  const typeBg    = meal.type === "breakfast" ? t.amberBg : meal.type === "lunch" ? t.greenBg : t.blueBg;
  return (
    <div style={{ background: t.surfaceAlt, borderRadius: 10, padding: "14px 15px", border: `1px solid ${t.borderLight}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
        <span style={{ fontSize: 14 }}>{mealIcon(meal.type)}</span>
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: typeColor, background: typeBg, borderRadius: 20, padding: "2px 9px" }}>
          {meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}
        </span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginBottom: 7, lineHeight: 1.3 }}>{meal.name}</div>
      <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 10, lineHeight: 1.8 }}>{meal.ingredients}</div>
      <div style={{ fontSize: 11.5, background: t.surface, borderRadius: 8, padding: "8px 10px", color: t.textMuted, borderLeft: `3px solid ${t.greenMid}`, lineHeight: 1.6 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: t.green, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 3 }}>Prep</div>
        {meal.prep}
      </div>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 10 }}>
        {[
          { label: `~${meal.cal} kcal`, color: t.green, bg: t.greenBg },
          { label: `P: ${meal.pro}g`,   color: t.blue,  bg: t.blueBg  },
          { label: `C: ${meal.carb}g`,  color: t.amber, bg: t.amberBg },
          { label: `F: ${meal.fat}g`,   color: t.coral, bg: t.coralBg },
        ].map(b => (
          <span key={b.label} style={{ fontSize: 10.5, padding: "2px 8px", borderRadius: 10, fontWeight: 600, background: b.bg, color: b.color }}>{b.label}</span>
        ))}
      </div>
    </div>
  );
}

function DayCard({ dayData, t }) {
  const [open, setOpen] = useState(false);
  const totalCal = dayData.meals.reduce((s, m) => s + m.cal, 0);
  const totalPro = dayData.meals.reduce((s, m) => s + m.pro, 0);

  return (
    <div style={{ border: `1px solid ${t.border}`, borderRadius: 12, overflow: "hidden", boxShadow: t.shadowCard }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "13px 16px", cursor: "pointer",
          background: open ? t.greenBg : t.surfaceAlt,
          transition: "background 0.2s", userSelect: "none",
        }}
      >
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: t.green }}>
            Day {dayData.day} <span style={{ color: t.textMuted, fontWeight: 500 }}>— {dayData.theme}</span>
          </div>
          <div style={{ fontSize: 11.5, color: t.textSubtle, marginTop: 3 }}>
            {dayData.meals.map(m => m.name).join(" · ")}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.green }}>{totalCal} kcal</div>
            <div style={{ fontSize: 10.5, color: t.textSubtle }}>P: {totalPro}g</div>
          </div>
          <span style={{ fontSize: 18, color: t.textSubtle, transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s", display: "inline-block", lineHeight: 1 }}>▾</span>
        </div>
      </div>
      {open && (
        <div style={{ padding: "14px", borderTop: `1px solid ${t.border}`, background: t.surface, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
          {dayData.meals.map(m => <MealBlock key={m.type} meal={m} t={t} />)}
        </div>
      )}
    </div>
  );
}

function SectionCard({ icon, title, children, t }) {
  return (
    <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, marginBottom: "1.5rem", overflow: "hidden", boxShadow: t.shadow }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 20px", borderBottom: `1px solid ${t.borderLight}`, background: t.surfaceAlt }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: t.text, margin: 0, letterSpacing: "-0.2px" }}>{title}</h2>
      </div>
      <div style={{ padding: "16px 20px" }}>{children}</div>
    </div>
  );
}

// ─── PWA BANNERS ──────────────────────────────────────────────────────────────

/** Offline / Online notification strip */
function OfflineBanner({ isOnline, t }) {
  const [visible, setVisible] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setWasOffline(true);
      setVisible(true);
    } else if (wasOffline) {
      // Back online — show brief "you're back" message then hide
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, wasOffline]);

  if (!visible) return null;

  const bg    = isOnline ? t.greenBg : t.amberBg;
  const color = isOnline ? t.green   : t.amber;
  const icon  = isOnline ? "✅"       : "📵";
  const msg   = isOnline ? "You're back online!" : "You're offline — plan is fully available.";

  return (
    <div style={{
      position: "fixed", bottom: 16, left: "50%", transform: "translateX(-50%)",
      zIndex: 9999, background: bg, color, border: `1px solid ${color}`,
      borderRadius: 30, padding: "10px 20px", fontSize: 13, fontWeight: 600,
      boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
      display: "flex", alignItems: "center", gap: 8,
      animation: "slideUp 0.3s ease",
    }}>
      <span>{icon}</span> {msg}
    </div>
  );
}

/** Install prompt banner */
function InstallBanner({ installPrompt, triggerInstall, t }) {
  const [dismissed, setDismissed] = useState(false);

  if (!installPrompt || dismissed) return null;

  return (
    <div style={{
      position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)",
      zIndex: 9998, background: t.surface, border: `1px solid ${t.border}`,
      borderRadius: 16, padding: "14px 18px", fontSize: 13,
      boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
      display: "flex", alignItems: "center", gap: 12,
      maxWidth: "calc(100vw - 32px)", width: 380,
    }}>
      <span style={{ fontSize: 26 }}>🌿</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, color: t.text, marginBottom: 3 }}>Add to Home Screen</div>
        <div style={{ color: t.textMuted, fontSize: 12 }}>Install for offline access & a native app feel</div>
      </div>
      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
        <button
          onClick={() => setDismissed(true)}
          style={{ background: "transparent", border: `1px solid ${t.border}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, color: t.textMuted, fontFamily: "inherit" }}
        >Not now</button>
        <button
          onClick={triggerInstall}
          style={{ background: t.green, border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 12, color: "#fff", fontWeight: 600, fontFamily: "inherit" }}
        >Install</button>
      </div>
    </div>
  );
}

/** Update available banner */
function UpdateBanner({ updateAvailable, applyUpdate, t }) {
  if (!updateAvailable) return null;
  return (
    <div style={{
      position: "fixed", top: 70, left: "50%", transform: "translateX(-50%)",
      zIndex: 9997, background: t.blueBg, border: `1px solid ${t.blue}`,
      borderRadius: 30, padding: "10px 18px", fontSize: 12, fontWeight: 600,
      color: t.blue, boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      🔄 New version available —{" "}
      <button
        onClick={applyUpdate}
        style={{ background: t.blue, color: "#fff", border: "none", borderRadius: 20, padding: "4px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "inherit" }}
      >Update now</button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function DietPlanApp() {
  const [dark, setDark] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : false
  );
  const [activeWeek, setActiveWeek] = useState(1);

  // ── PWA hooks ──
  const { installPrompt, triggerInstall } = usePWAInstall();
  const isOnline                          = useOnlineStatus();
  const { updateAvailable, applyUpdate }  = usePWAUpdate();

  const t = themes[dark ? "dark" : "light"];

  useEffect(() => {
    document.body.style.background = t.bg;
    document.body.style.color      = t.text;
  }, [dark, t.bg, t.text]);

  // Update the meta theme-color dynamically when toggling dark mode
  useEffect(() => {
    const meta = document.querySelector("meta[name='theme-color']");
    if (meta) meta.setAttribute("content", dark ? "#0F1009" : "#3B7A1A");
  }, [dark]);

  const weekDays = DAYS.filter(d => {
    const w = WEEKS.find(w => w.num === activeWeek);
    return d.day >= w.range[0] && d.day <= w.range[1];
  });

  return (
    <div style={{
      background: t.bg, minHeight: "100vh", color: t.text,
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
      transition: "background 0.3s, color 0.3s",
      // Safe area insets for notched phones (iPhone, etc.)
      paddingTop: "env(safe-area-inset-top)",
      paddingBottom: "env(safe-area-inset-bottom)",
    }}>

      {/* ── Inline keyframe for slideUp animation ─────────────────── */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateX(-50%) translateY(20px); opacity: 0; }
          to   { transform: translateX(-50%) translateY(0);    opacity: 1; }
        }
        * { -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 3px; }
      `}</style>

      {/* ── PWA Banners ───────────────────────────────────────────── */}
      <UpdateBanner  updateAvailable={updateAvailable} applyUpdate={applyUpdate}   t={t} />
      <OfflineBanner isOnline={isOnline}                                            t={t} />
      <InstallBanner installPrompt={installPrompt} triggerInstall={triggerInstall}  t={t} />

      {/* ── Topbar ────────────────────────────────────────────────── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: dark ? "rgba(15,16,9,0.92)" : "rgba(244,241,235,0.92)",
        backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
        borderBottom: `1px solid ${t.border}`,
        padding: "10px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🌿</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: t.green, letterSpacing: "-0.3px" }}>
            30-Day Diet Plan
          </span>
          {/* Online indicator dot */}
          <span style={{
            width: 7, height: 7, borderRadius: "50%",
            background: isOnline ? "#4CAF50" : "#FF9800",
            display: "inline-block", flexShrink: 0,
            boxShadow: isOnline ? "0 0 0 2px rgba(76,175,80,0.25)" : "0 0 0 2px rgba(255,152,0,0.25)",
          }} title={isOnline ? "Online" : "Offline"} />
        </div>
        <button
          onClick={() => setDark(d => !d)}
          style={{
            background: t.surfaceAlt, border: `1px solid ${t.border}`,
            borderRadius: 50, padding: "6px 14px", cursor: "pointer",
            fontSize: 13, color: t.textMuted, fontFamily: "inherit",
            display: "flex", alignItems: "center", gap: 6,
            transition: "all 0.2s", WebkitAppearance: "none",
          }}
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "2rem 1rem 6rem" }}>

        {/* ── Header ───────────────────────────────────────────────── */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ display: "inline-block", background: t.greenBg, border: `1px solid ${t.greenMid}`, borderRadius: 30, padding: "4px 16px", marginBottom: 12, fontSize: 12, color: t.green, fontWeight: 600, letterSpacing: "0.5px" }}>
            PERSONALIZED INDIAN DIET PLAN
          </div>
          <h1 style={{ fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 700, color: t.text, margin: "0 0 8px", lineHeight: 1.2, letterSpacing: "-0.5px" }}>
            30-Day Fat Loss &amp; Muscle Build Plan
          </h1>
          <p style={{ fontSize: 14, color: t.textMuted, margin: 0 }}>
            Personalized for 160 kg body weight · Goal: 70–80 kg · 3 meals per day · Indian diet
          </p>
        </div>

        {/* ── Macros ───────────────────────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10, marginBottom: "1.75rem" }}>
          <MacroCard label="Daily Calories" value="3,840" unit="kcal" color={t.green} t={t} />
          <MacroCard label="Protein"        value="143"   unit="g"    color={t.blue}  t={t} />
          <MacroCard label="Fat"            value="112"   unit="g"    color={t.amber} t={t} />
          <MacroCard label="Carbs"          value="565"   unit="g"    color={t.coral} t={t} />
          <MacroCard label="Fiber"          value="54"    unit="g"    color={t.teal}  t={t} />
          <MacroCard label="Water"          value="4–5"   unit="L/day" color={t.blue} t={t} />
        </div>

        {/* ── Formula ───────────────────────────────────────────────── */}
        <SectionCard icon="🧮" title="Formula Breakdown" t={t}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 10, fontSize: 13 }}>
            {[
              { color: t.green, label: "Calories:", val: "160 × 24 = 3,840 kcal/day" },
              { color: t.blue,  label: "Protein:",  val: "75 × 1.9 = 142.5 ≈ 143 g/day" },
              { color: t.amber, label: "Fat:",      val: "160 × 0.7 = 112 g/day" },
              { color: t.teal,  label: "Fiber:",    val: "(3840÷1000) × 14 = 53.76 ≈ 54 g/day" },
              { color: t.coral, label: "Carbs:",    val: "(3840 − 572 − 1008) ÷ 4 = 565 g/day" },
              { color: t.green, label: "Note:", val: "Goal weight used as 75 kg (midpoint of 70–80 kg target range)", special: true },
            ].map(f => (
              <div key={f.label} style={{ background: f.special ? t.greenBg : t.surfaceAlt, border: `1px solid ${t.borderLight}`, borderRadius: 8, padding: "10px 13px" }}>
                <strong style={{ color: f.color }}>{f.label}</strong> {f.val}
              </div>
            ))}
          </div>
        </SectionCard>

        {/* ── Drinks ────────────────────────────────────────────────── */}
        <SectionCard icon="💧" title="Daily Drink Routine" t={t}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {DRINK_ROUTINE.map(d => (
              <div key={d.drink} style={{ background: t.surfaceAlt, borderRadius: 10, padding: "13px 14px", border: `1px solid ${t.borderLight}` }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: t.green, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 7 }}>{d.time}</div>
                <div style={{ fontSize: 15, marginBottom: 4 }}>{d.icon} <strong style={{ color: t.text, fontSize: 13 }}>{d.drink}</strong></div>
                <div style={{ fontSize: 12, color: t.textMuted, lineHeight: 1.6 }}>{d.note}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* ── Meal Plan ─────────────────────────────────────────────── */}
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, marginBottom: "1.5rem", overflow: "hidden", boxShadow: t.shadow }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 20px", borderBottom: `1px solid ${t.borderLight}`, background: t.surfaceAlt }}>
            <span style={{ fontSize: 20 }}>📅</span>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: t.text, margin: 0 }}>30-Day Meal Plan</h2>
          </div>
          <div style={{ display: "flex", gap: 6, padding: "14px 20px 0", overflowX: "auto" }}>
            {WEEKS.map(w => (
              <button
                key={w.num}
                onClick={() => setActiveWeek(w.num)}
                style={{
                  padding: "7px 18px", borderRadius: 30, fontSize: 13, fontWeight: 600,
                  cursor: "pointer", whiteSpace: "nowrap",
                  border: `1px solid ${activeWeek === w.num ? t.green : t.border}`,
                  background: activeWeek === w.num ? t.green : "transparent",
                  color: activeWeek === w.num ? "#fff" : t.textMuted,
                  fontFamily: "inherit", transition: "all 0.2s", WebkitAppearance: "none",
                }}
              >{w.label}</button>
            ))}
          </div>
          <div style={{ padding: "14px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
            {weekDays.map(d => <DayCard key={d.day} dayData={d} t={t} />)}
          </div>
        </div>

        {/* ── Shopping Items ────────────────────────────────────────── */}
        <SectionCard icon="🛒" title="Recommended Additional Items" t={t}>
          <p style={{ fontSize: 13, color: t.textMuted, marginBottom: 12 }}>Add these to your shopping list for a complete, balanced diet:</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {ADD_ITEMS.map(item => (
              <span key={item} style={{ fontSize: 12.5, background: t.tealBg, color: t.teal, borderRadius: 20, padding: "4px 12px", border: `1px solid ${dark ? "#1a3a2e" : "#b0dfd0"}`, fontWeight: 500 }}>{item}</span>
            ))}
          </div>
        </SectionCard>

        {/* ── Tips ──────────────────────────────────────────────────── */}
        <SectionCard icon="💡" title="Guidelines & Tips" t={t}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
            {TIPS.map(tip => (
              <div key={tip.title} style={{ background: t.surfaceAlt, borderRadius: 10, padding: "13px 14px", border: `1px solid ${t.borderLight}` }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: t.text, marginBottom: 10, display: "flex", alignItems: "center", gap: 7 }}>
                  <span style={{ fontSize: 16 }}>{tip.icon}</span> {tip.title}
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 5 }}>
                  {tip.items.map(item => (
                    <li key={item} style={{ fontSize: 12, color: t.textMuted, lineHeight: 1.5, paddingLeft: 14, position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: t.green, fontWeight: 700 }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* ── Footer ────────────────────────────────────────────────── */}
        <div style={{ textAlign: "center", marginTop: "2rem", fontSize: 12, color: t.textSubtle }}>
          🌿 Stay consistent · Stay hydrated · Track your progress weekly
          <br />
          <span style={{ fontSize: 11, opacity: 0.6 }}>
            {isOnline ? "🟢 Online" : "🟠 Offline"} · PWA v1.0
          </span>
        </div>
      </div>
    </div>
  );
}