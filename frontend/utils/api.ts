const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function fetchLocations() {
    try {
        const response = await fetch(`${API_BASE_URL}/locations`);
        if (!response.ok) throw new Error('Failed to fetch locations');
        const data = await response.json();
        return data.locations;
    } catch (error) {
        console.error('Error fetching locations:', error);
        return [];
    }
}

export async function predictPrice(features: any) {
    try {
        const response = await fetch(`${API_BASE_URL}/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(features),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to predict price');
        }
        return await response.json();
    } catch (error) {
        console.error('Error predicting price:', error);
        throw error;
    }
}
