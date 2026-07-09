import { test, expect } from '@playwright/test';

// Using .serial guarantees execution order and shares variables across tests
test.describe.serial('Restful-Booker API CRUD & Negative Test Suite', () => {
    let token: string;
    let bookingId: number;

    // 1. Setup Authentication before running the CRUD operations
    test.beforeAll(async ({ playwright }) => {
        const apiContext = await playwright.request.newContext({
            baseURL: 'https://restful-booker.herokuapp.com'
        });

        const response = await apiContext.post('/auth', {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        token = body.token;
        expect(token).toBeDefined();
    });

    // 2. CREATE - Create a new booking
    test('Should successfully create a booking', async ({ request }) => {
        const response = await request.post('https://restful-booker.herokuapp.com/booking', {
            data: {
                firstname: 'John',
                lastname: 'Doe',
                totalprice: 150,
                depositpaid: true,
                bookingdates: {
                    checkin: '2026-08-01',
                    checkout: '2026-08-05'
                },
                additionalneeds: 'Breakfast'
            }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        
        expect(body).toHaveProperty('bookingid');
        expect(body.booking.firstname).toBe('John');
        bookingId = body.bookingid;
    });

    // 3. READ - Get the created booking
    test('Should successfully retrieve the created booking', async ({ request }) => {
        expect(bookingId).toBeDefined();

        const response = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
            headers: {
                'Accept': 'application/json'
            }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.firstname).toBe('John');
    });

    // 4. UPDATE - Update the booking using the Auth Token
    test('Should successfully update the booking details', async ({ request }) => {
        expect(bookingId).toBeDefined();

        const response = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            },
            data: {
                firstname: 'Jane',
                lastname: 'Doe',
                totalprice: 180,
                depositpaid: false,
                bookingdates: {
                    checkin: '2026-08-01',
                    checkout: '2026-08-06'
                },
                additionalneeds: 'Late Checkout'
            }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.firstname).toBe('Jane');
    });

    // 5. NEGATIVE CASE - Attempt to update booking with an invalid token
    test('Should fail to update the booking with an invalid token', async ({ request }) => {
        expect(bookingId).toBeDefined();

        const response = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': 'token=invalid_token_12345'
            },
            data: {
                firstname: 'Hacker',
                lastname: 'Doe',
                totalprice: 0,
                depositpaid: false,
                bookingdates: {
                    checkin: '2026-08-01',
                    checkout: '2026-08-06'
                },
                additionalneeds: 'Free Everything'
            }
        });

        expect(response.status()).toBe(403);
    });

    // 6. DELETE - Clean up by deleting the created booking
    test('Should successfully delete the booking', async ({ request }) => {
        expect(bookingId).toBeDefined();

        const response = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `token=${token}`
            }
        });

        expect(response.status()).toBe(201);
    });
});
