# Visual Network Mapper Backend

This is a FastAPI backend for a visual network mapper application, using SQLite for the database.

## Setup

1.  **Install Dependencies**

    ```bash
    pip install -r requirements.txt
    ```

2.  **Seed the Database**

    Populate the database with random devices and connections:

    ```bash
    python seed.py
    ```

## Running the API

Start the development server using `uvicorn`:

```bash
uvicorn main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

## API Documentation

Once the server is running, you can access the interactive API documentation at:

-   **Swagger UI:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
-   **ReDoc:** [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

## Testing

You can verify the API is serving data correctly by running the verification script:

```bash
python verify_api.py
```
