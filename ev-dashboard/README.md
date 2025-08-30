# EV Dashboard

## Overview
The EV Dashboard is a React application that visualizes electric vehicle population data using various charts. It provides insights into the distribution of electric vehicles by make, model year, and type.

## Project Structure
```
ev-dashboard
├── src
│   ├── App.js
│   └── data-to-visualize
│       └── Electric_Vehicle_Population_Data.csv
├── .gitignore
├── package.json
├── README.md
└── yarn.lock
```

## Setup Instructions

1. **Clone the repository**
   ```
   git clone <repository-url>
   cd ev-dashboard
   ```

2. **Install dependencies**
   ```
   yarn install
   ```

3. **Run the application**
   ```
   yarn start
   ```

## Usage
Once the application is running, you will see three main visualizations:
- **Vehicles by Make**: A bar chart showing the count of electric vehicles by their make.
- **EVs Over the Years**: A line chart displaying the number of electric vehicles over the years.
- **EV Type Distribution**: A pie chart illustrating the distribution of different types of electric vehicles.

Additionally, a data preview table will display the first 10 entries of the dataset.

## Data Source
The application uses the dataset located at `src/data-to-visualize/Electric_Vehicle_Population_Data.csv` for visualizations.

## Contributing
Feel free to submit issues or pull requests for improvements or bug fixes. 

## License
This project is licensed under the MIT License.