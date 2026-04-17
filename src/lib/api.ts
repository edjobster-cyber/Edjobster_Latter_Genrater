export const generateDocument = async (endpoint: string, formData: any, responseKey: string): Promise<string> => {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
    const token = localStorage.getItem('access_token');

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(formData),
    });

    if (!response.ok) {
        let errorMessage = `Failed to generate document: ${response.status}`;
        try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorData.msg || errorMessage;
        } catch (e) {
            // Ignore JSON parse error for error response
        }
        throw new Error(errorMessage);
    }

    const data = await response.json();
    let result = data[responseKey] || '';

    // If the string is double-stringified (starts and ends with quotes), unescape it
    if (typeof result === 'string' && result.startsWith('"') && result.endsWith('"')) {
        try {
            result = JSON.parse(result);
        } catch (e) {
            // If JSON.parse fails, strip leading/trailing quotes manually
            result = result.slice(1, -1);
        }
    }

    return result.trim();
};

export const updateDocumentContent = async (documentId: string, title: string, content: string): Promise<void> => {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
    const token = localStorage.getItem('access_token');

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${baseUrl}/letters/generated-letters/${documentId}/`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
            title,
            content,
        }),
    });

    if (!response.ok) {
        let errorMessage = `Failed to update document: ${response.status}`;
        try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorData.detail || errorData.msg || errorMessage;
        } catch (e) {
            // Ignore JSON parse error for error response
        }
        throw new Error(errorMessage);
    }
};
