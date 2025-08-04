# To-Do List Application

A simple and clean web-based to-do list application built with Node.js, Express, and EJS templating engine.

## Features

- ✅ Add new to-do items
- 🗑️ Delete existing to-do items
- 📱 Responsive design
- 🎨 Clean and modern UI
- ⚡ Fast and lightweight

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML, CSS, EJS (Embedded JavaScript)
- **Dependencies**: 
  - `express` - Web framework
  - `body-parser` - Request body parsing middleware
  - `ejs` - Template engine

## Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd To-do-list
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   node app.js
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Adding Items
- Type your to-do item in the input field
- Click the "Add" button or press Enter
- The item will appear in your list

### Deleting Items
- Click the "Delete" button next to any item
- The item will be removed from your list

## Project Structure

```
To-do-list/
├── app.js              # Main server file
├── package.json        # Project dependencies and scripts
├── public/
│   └── styles.css      # CSS styles for the application
└── views/
    └── index.ejs       # Main HTML template
```

## API Endpoints

- `GET /` - Display the main to-do list page
- `POST /add` - Add a new to-do item
- `POST /delete` - Delete a to-do item by index

## Development

### Running in Development Mode
```bash
node app.js
```

The server will start on port 3000. You can change the port by modifying the `port` variable in `app.js`.

### Customization

- **Styling**: Modify `public/styles.css` to change the appearance
- **Functionality**: Edit `app.js` to add new features
- **Layout**: Update `views/index.ejs` to change the HTML structure

## Future Enhancements

- [ ] Persist data using a database
- [ ] Add user authentication
- [ ] Mark items as completed
- [ ] Add due dates
- [ ] Categories/tags for items
- [ ] Search functionality
- [ ] Dark mode toggle

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

If you encounter any issues or have questions, please open an issue in the repository. 