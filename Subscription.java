import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class Subscription {
    public String name;
    public double cost;            // Cost per period
    public String frequency;       // "Monthly" or "Yearly"
    public LocalDate lastUsed;
    public int priority;           // Priority/Weightage: 1 (Low) to 5 (Critical)
    public boolean isEssential;      // True for necessities like phone, utilities, etc.

    public Subscription(String name, double cost, String frequency, LocalDate lastUsed, int priority, boolean isEssential) {
        this.name = name;
        this.cost = cost;
        this.frequency = frequency;
        this.lastUsed = lastUsed;
        this.priority = priority;
        this.isEssential = isEssential;
    }

    // Calculates how many days since the service was used
    public long getDaysInactive() {
        return ChronoUnit.DAYS.between(lastUsed, LocalDate.now());
    }

    // Calculates how much money will be LOST in the next year if kept
    public double getFutureLoss() {
        if (frequency.equalsIgnoreCase("Monthly")) {
            return cost * 12;
        } else {
            return cost; // Assuming yearly renewal happens once
        }
    }

    // Determines if this is a "Sunk Cost Trap" (High cost, low usage)
    // Essential items are never considered traps (phone, utilities, etc.)
    public boolean isTrap() {
        if (isEssential) {
            return false; // Essential services are never traps
        }
        // Adjust threshold based on priority: Higher priority = longer grace period
        int threshold = 30 + (priority * 10); // 1=40 days, 2=50 days, 3=60 days, 4=70 days, 5=80 days
        return getDaysInactive() > threshold;
    }
    
    // Get priority as a readable string
    public String getPriorityString() {
        switch (priority) {
            case 1: return "Low";
            case 2: return "Medium";
            case 3: return "High";
            case 4: return "Very High";
            case 5: return "Critical";
            default: return "Medium";
        }
    }
}