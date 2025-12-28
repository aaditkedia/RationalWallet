# RationalWallet: Sunk Cost Defender 💰

A Java Swing application that helps you identify and eliminate wasteful subscriptions by combating the psychological sunk cost fallacy. Track your subscriptions, analyze their usage, and make data-driven decisions about what to keep or cancel.

![Java](https://img.shields.io/badge/Java-17+-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Features

### Core Functionality
- **Subscription Tracking**: Add and manage all your subscriptions in one place
- **Usage Analysis**: Track how many days since you last used each service
- **Future Cost Projection**: See exactly how much you'll spend in the next year
- **Smart Alerts**: Get warned when you're falling into the sunk cost trap

### Advanced Features
- **Priority System**: Assign priority levels (1-5) to subscriptions
  - Higher priority = longer grace period before flagging as wasteful
  - Helps you focus on what matters most
- **Essential Service Protection**: Mark necessities (phone, utilities, internet) as essential
  - Essential services are never flagged as wasteful
  - Perfect for bills you need regardless of "usage"
- **Beautiful Modern UI**: Clean, intuitive interface with color-coded warnings
  - Red = Wasteful subscriptions
  - Blue = Essential services
  - Green = Active subscriptions

## 🚀 Getting Started

### Prerequisites
- Java JDK 8 or higher
- Any Java IDE (IntelliJ IDEA, Eclipse, VS Code) or command line

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/RationalWallet.git
   cd RationalWallet
   ```

2. **Compile the project**
   ```bash
   javac *.java
   ```

3. **Run the application**
   ```bash
   java RationalWalletApp
   ```

## 📖 How to Use

### Adding a Subscription

1. **Service Name**: Enter the name of the subscription (e.g., "Netflix", "Spotify")
2. **Cost**: Enter the monthly or yearly cost in dollars
3. **Frequency**: Select Monthly or Yearly
4. **Priority**: Choose priority level (1=Low to 5=Critical)
   - Low priority items get flagged faster if unused
   - Critical items get more leniency
5. **Last Used**: Enter the date you last used the service (YYYY-MM-DD format)
   - Defaults to today's date
6. **Essential Service**: Check this box for necessities like:
   - Phone bills
   - Internet/Utilities
   - Insurance
   - Any service you need regardless of active usage
7. Click **"Add & Analyze"** to add the subscription

### Understanding the Results

The table shows:
- **Service**: Name of the subscription
- **Cost**: Cost per period (monthly or yearly)
- **Priority**: Your assigned priority level
- **Essential**: Whether it's marked as essential
- **Inactive Days**: Days since last use
- **Future 1yr Cost**: Projected cost if kept for a year
- **Verdict**: 
  - 🟢 **Active**: Used recently, keep it
  - 🔵 **ESSENTIAL**: Marked as essential, never flagged
  - 🔴 **WASTEFUL**: Unused for too long, consider canceling

### The Sunk Cost Fallacy

The app helps you avoid the psychological trap of keeping subscriptions because "you already paid for them." Instead, it focuses on:
- **Future value**: What will this cost you going forward?
- **Actual usage**: When did you last use it?
- **Rational decisions**: Ignore past spending, focus on future savings

## 🎨 Screenshots

The application features:
- Modern card-based design
- Color-coded warnings
- Clean, readable table layout
- Real-time savings calculator

## 📁 Project Structure

```
RationalWallet/
├── RationalWalletApp.java    # Main entry point
├── WalletGUI.java            # GUI and main application logic
├── Subscription.java         # Subscription data model
├── README.md                 # This file
├── LICENSE                   # MIT License
└── .gitignore               # Git ignore rules
```

## 🔧 Technical Details

### Classes

**Subscription.java**
- Data model for subscription information
- Calculates days inactive, future loss, and trap status
- Priority-based threshold calculation
- Essential service protection

**WalletGUI.java**
- Swing-based GUI implementation
- Modern styling with custom colors and fonts
- Table rendering with color-coded verdicts
- Input validation and error handling

**RationalWalletApp.java**
- Application entry point
- Launches GUI on Event Dispatch Thread

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💡 Tips for Best Results

1. **Be Honest**: Enter accurate "last used" dates for better analysis
2. **Use Priority Wisely**: Higher priority for services you value more
3. **Mark Essentials**: Don't forget to mark phone, utilities, etc. as essential
4. **Regular Reviews**: Add subscriptions as you sign up, review monthly
5. **Act on Warnings**: When you see "WASTEFUL", seriously consider canceling

## 🐛 Known Issues

- IDE may show false "cannot find symbol" errors - this is an indexing issue, code compiles fine
- Table renderer may need bounds checking for edge cases (rare)

## 📧 Support

If you encounter any issues or have suggestions, please open an issue on GitHub.

## 🙏 Acknowledgments

- Built with Java Swing
- Inspired by behavioral economics and the sunk cost fallacy
- Designed to help people make more rational financial decisions

---

**Remember**: Past spending is irrelevant. Focus on future value! 💪

