import pandas as pd
import numpy as np
import random

# Seed for reproducibility
np.random.seed(42)
random.seed(42)

localities = [
    "Vashi", "Kharghar", "Panvel", "Belapur", "Seawoods", "Nerul", 
    "Airoli", "Ghansoli", "Koparkhairane", "Kamothe", "Kalamboli", "Ulwe"
]

# Price per sqft range for Navi Mumbai (approximate)
locality_price_map = {
    "Vashi": 18000,
    "Kharghar": 10000,
    "Panvel": 7000,
    "Belapur": 14000,
    "Seawoods": 16000,
    "Nerul": 17000,
    "Airoli": 13000,
    "Ghansoli": 11000,
    "Koparkhairane": 12000,
    "Kamothe": 6500,
    "Kalamboli": 6000,
    "Ulwe": 7500
}

data = []
for _ in range(2500):
    loc = random.choice(localities)
    bhk = random.randint(1, 4)
    bath = bhk if random.random() > 0.3 else bhk + 1
    area = bhk * 500 + random.randint(-100, 500)
    
    total_floors = random.randint(4, 40)
    floor = random.randint(1, total_floors)
    age = random.randint(0, 30)
    parking = 1 if random.random() > 0.4 else 0
    lift = 1 if random.random() > 0.2 else 0
    
    # Base price calculation
    base_price = area * locality_price_map[loc]
    
    # Add noise and factors
    price = base_price * (1 + (random.random() - 0.5) * 0.2) # +/- 10% noise
    price += (total_floors - floor) * 5000 # higher floors slightly cheaper or more expensive? usually premium on higher floors in some areas
    price -= age * 20000 # older is cheaper
    price += parking * 200000
    price += lift * 100000
    
    data.append([
        loc, area, bhk, bath, floor, total_floors, age, parking, lift, int(price)
    ])

df = pd.DataFrame(data, columns=[
    "location", "area_sqft", "bhk", "bathrooms", "floor", 
    "total_floors", "age_of_property", "parking", "lift", "actual_price"
])

df.to_csv("navi_mumbai_real_estate_uncleaned_2500_cleaned.csv", index=False)
print("Synthetic dataset created: navi_mumbai_real_estate_uncleaned_2500_cleaned.csv")
