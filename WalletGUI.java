import java.awt.*;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import javax.swing.*;
import javax.swing.border.EmptyBorder;
import javax.swing.border.LineBorder;
import javax.swing.table.DefaultTableCellRenderer;
import javax.swing.table.DefaultTableModel;

public class WalletGUI extends JFrame {

    private final ArrayList<Subscription> subsList = new ArrayList<>();
    private DefaultTableModel tableModel;
    private JTable table;
    
    // Modern color scheme
    private static final Color PRIMARY_COLOR = new Color(52, 73, 94);      // Dark blue-gray
    private static final Color ACCENT_COLOR = new Color(46, 204, 113);    // Green
    private static final Color WARNING_COLOR = new Color(231, 76, 60);    // Red
    private static final Color BG_COLOR = new Color(245, 246, 250);      // Light gray
    private static final Color PANEL_COLOR = Color.WHITE;
    
    // Inputs
    private JTextField nameField, costField, dateField;
    private JComboBox<String> freqBox;
    private JComboBox<String> priorityBox;
    private JCheckBox essentialCheckBox;
    private JLabel totalWasteLabel;

    public WalletGUI() {
        setTitle("RationalWallet: Sunk Cost Defender");
        setSize(1100, 700);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        getContentPane().setBackground(BG_COLOR);
        
        initializeUI();
    }

    private void initializeUI() {
        setLayout(new BorderLayout(15, 15));
        ((JComponent) getContentPane()).setBorder(new EmptyBorder(15, 15, 15, 15));
        
        // --- TOP PANEL: Input (Modern Card Design) ---
        JPanel inputPanel = createInputPanel();
        add(inputPanel, BorderLayout.NORTH);

        // --- CENTER PANEL: Visualization Table ---
        JPanel tablePanel = createTablePanel();
        add(tablePanel, BorderLayout.CENTER);

        // --- BOTTOM PANEL: Summary ---
        JPanel bottomPanel = createBottomPanel();
        add(bottomPanel, BorderLayout.SOUTH);
    }
    
    private JPanel createInputPanel() {
        JPanel mainPanel = new JPanel(new BorderLayout());
        mainPanel.setBackground(PANEL_COLOR);
        mainPanel.setBorder(BorderFactory.createCompoundBorder(
            new LineBorder(new Color(220, 220, 220), 1, true),
            new EmptyBorder(20, 20, 20, 20)
        ));
        
        // Title
        JLabel titleLabel = new JLabel("Add New Subscription");
        titleLabel.setFont(new Font("Segoe UI", Font.BOLD, 20));
        titleLabel.setForeground(PRIMARY_COLOR);
        mainPanel.add(titleLabel, BorderLayout.NORTH);
        
        // Input fields panel
        JPanel fieldsPanel = new JPanel(new GridBagLayout());
        fieldsPanel.setBackground(PANEL_COLOR);
        GridBagConstraints gbc = new GridBagConstraints();
        gbc.insets = new Insets(8, 8, 8, 8);
        gbc.anchor = GridBagConstraints.WEST;
        
        // Service Name
        gbc.gridx = 0; gbc.gridy = 0;
        fieldsPanel.add(createStyledLabel("Service Name:"), gbc);
        gbc.gridx = 1;
        nameField = createStyledTextField(15);
        fieldsPanel.add(nameField, gbc);
        
        // Cost
        gbc.gridx = 2;
        fieldsPanel.add(createStyledLabel("Cost ($):"), gbc);
        gbc.gridx = 3;
        costField = createStyledTextField(8);
        fieldsPanel.add(costField, gbc);
        
        // Frequency
        gbc.gridx = 4;
        fieldsPanel.add(createStyledLabel("Frequency:"), gbc);
        gbc.gridx = 5;
        freqBox = new JComboBox<>(new String[]{"Monthly", "Yearly"});
        styleComboBox(freqBox);
        fieldsPanel.add(freqBox, gbc);
        
        // Priority
        gbc.gridx = 0; gbc.gridy = 1;
        fieldsPanel.add(createStyledLabel("Priority:"), gbc);
        gbc.gridx = 1;
        priorityBox = new JComboBox<>(new String[]{"Low (1)", "Medium (2)", "High (3)", "Very High (4)", "Critical (5)"});
        styleComboBox(priorityBox);
        priorityBox.setSelectedIndex(1); // Default to Medium
        fieldsPanel.add(priorityBox, gbc);
        
        // Last Used Date
        gbc.gridx = 2;
        fieldsPanel.add(createStyledLabel("Last Used:"), gbc);
        gbc.gridx = 3;
        dateField = createStyledTextField(12);
        dateField.setText(LocalDate.now().toString());
        dateField.setToolTipText("Format: YYYY-MM-DD");
        fieldsPanel.add(dateField, gbc);
        
        // Essential Checkbox
        gbc.gridx = 4;
        essentialCheckBox = new JCheckBox("Essential Service");
        essentialCheckBox.setFont(new Font("Segoe UI", Font.PLAIN, 13));
        essentialCheckBox.setBackground(PANEL_COLOR);
        essentialCheckBox.setForeground(PRIMARY_COLOR);
        essentialCheckBox.setToolTipText("Check for necessities like phone, utilities, internet, etc.");
        fieldsPanel.add(essentialCheckBox, gbc);
        
        // Add Button
        gbc.gridx = 5;
        JButton addButton = createStyledButton("Add & Analyze", ACCENT_COLOR);
        addButton.addActionListener(e -> addSubscription());
        fieldsPanel.add(addButton, gbc);
        
        mainPanel.add(fieldsPanel, BorderLayout.CENTER);
        return mainPanel;
    }
    
    private JPanel createTablePanel() {
        JPanel panel = new JPanel(new BorderLayout());
        panel.setBackground(PANEL_COLOR);
        panel.setBorder(BorderFactory.createCompoundBorder(
            new LineBorder(new Color(220, 220, 220), 1, true),
            new EmptyBorder(15, 15, 15, 15)
        ));
        
        // Title
        JLabel tableTitle = new JLabel("Subscription Analysis");
        tableTitle.setFont(new Font("Segoe UI", Font.BOLD, 18));
        tableTitle.setForeground(PRIMARY_COLOR);
        tableTitle.setBorder(new EmptyBorder(0, 0, 10, 0));
        panel.add(tableTitle, BorderLayout.NORTH);
        
        // Table
        String[] columns = {"Service", "Cost", "Priority", "Essential", "Inactive Days", "Future 1yr Cost", "Verdict"};
        tableModel = new DefaultTableModel(columns, 0) {
            @Override
            public boolean isCellEditable(int row, int column) {
                return false;
            }
        };
        table = new JTable(tableModel);
        table.setRowHeight(30);
        table.setFont(new Font("Segoe UI", Font.PLAIN, 13));
        table.setSelectionBackground(new Color(ACCENT_COLOR.getRed(), ACCENT_COLOR.getGreen(), ACCENT_COLOR.getBlue(), 50));
        table.setGridColor(new Color(230, 230, 230));
        table.getTableHeader().setFont(new Font("Segoe UI", Font.BOLD, 13));
        table.getTableHeader().setBackground(PRIMARY_COLOR);
        table.getTableHeader().setForeground(Color.WHITE);
        table.getTableHeader().setPreferredSize(new Dimension(table.getTableHeader().getWidth(), 35));
        
        // Custom Renderer with better styling
        table.setDefaultRenderer(Object.class, new DefaultTableCellRenderer() {
            @Override
            public Component getTableCellRendererComponent(JTable table, Object value, 
                    boolean isSelected, boolean hasFocus, int row, int column) {
                Component c = super.getTableCellRendererComponent(table, value, isSelected, hasFocus, row, column);
                c.setFont(new Font("Segoe UI", Font.PLAIN, 13));
                
                if (isSelected) {
                    c.setBackground(new Color(ACCENT_COLOR.getRed(), ACCENT_COLOR.getGreen(), ACCENT_COLOR.getBlue(), 30));
                } else {
                    c.setBackground(row % 2 == 0 ? Color.WHITE : new Color(250, 250, 250));
                }
                
                // Check verdict column (index 6)
                if (column == 6 && table.getModel().getRowCount() > row) {
                    String verdict = (String) table.getModel().getValueAt(row, 6);
                    if ("WASTEFUL".equals(verdict)) {
                        c.setForeground(WARNING_COLOR);
                        c.setFont(new Font("Segoe UI", Font.BOLD, 13));
                    } else if ("ESSENTIAL".equals(verdict)) {
                        c.setForeground(new Color(52, 152, 219)); // Blue
                        c.setFont(new Font("Segoe UI", Font.BOLD, 13));
                    } else {
                        c.setForeground(new Color(46, 204, 113)); // Green
                    }
                } else {
                    c.setForeground(new Color(44, 62, 80));
                }
                
                setBorder(noFocusBorder);
                return c;
            }
        });
        
        JScrollPane scrollPane = new JScrollPane(table);
        scrollPane.setBorder(BorderFactory.createEmptyBorder());
        scrollPane.getViewport().setBackground(Color.WHITE);
        panel.add(scrollPane, BorderLayout.CENTER);
        
        return panel;
    }
    
    private JPanel createBottomPanel() {
        JPanel panel = new JPanel(new BorderLayout());
        panel.setBackground(PANEL_COLOR);
        panel.setBorder(BorderFactory.createCompoundBorder(
            new LineBorder(new Color(220, 220, 220), 1, true),
            new EmptyBorder(15, 20, 15, 20)
        ));
        
        totalWasteLabel = new JLabel("Total Future Savings Possible: $0.00");
        totalWasteLabel.setFont(new Font("Segoe UI", Font.BOLD, 20));
        totalWasteLabel.setForeground(PRIMARY_COLOR);
        totalWasteLabel.setHorizontalAlignment(SwingConstants.CENTER);
        panel.add(totalWasteLabel, BorderLayout.CENTER);
        
        return panel;
    }
    
    // Helper methods for styling
    private JLabel createStyledLabel(String text) {
        JLabel label = new JLabel(text);
        label.setFont(new Font("Segoe UI", Font.PLAIN, 13));
        label.setForeground(PRIMARY_COLOR);
        return label;
    }
    
    private JTextField createStyledTextField(int columns) {
        JTextField field = new JTextField(columns);
        field.setFont(new Font("Segoe UI", Font.PLAIN, 13));
        field.setBorder(BorderFactory.createCompoundBorder(
            new LineBorder(new Color(200, 200, 200), 1),
            new EmptyBorder(5, 8, 5, 8)
        ));
        return field;
    }
    
    private void styleComboBox(JComboBox<String> combo) {
        combo.setFont(new Font("Segoe UI", Font.PLAIN, 13));
        combo.setBackground(Color.WHITE);
        combo.setBorder(BorderFactory.createCompoundBorder(
            new LineBorder(new Color(200, 200, 200), 1),
            new EmptyBorder(5, 8, 5, 8)
        ));
    }
    
    private JButton createStyledButton(String text, Color bgColor) {
        JButton button = new JButton(text);
        button.setFont(new Font("Segoe UI", Font.BOLD, 13));
        button.setBackground(bgColor);
        button.setForeground(Color.WHITE);
        button.setBorderPainted(false);
        button.setFocusPainted(false);
        button.setCursor(new Cursor(Cursor.HAND_CURSOR));
        button.setPreferredSize(new Dimension(140, 35));
        
        // Hover effect
        button.addMouseListener(new java.awt.event.MouseAdapter() {
            @Override
            public void mouseEntered(java.awt.event.MouseEvent evt) {
                button.setBackground(bgColor.darker());
            }
            @Override
            public void mouseExited(java.awt.event.MouseEvent evt) {
                button.setBackground(bgColor);
            }
        });
        
        return button;
    }

    private void addSubscription() {
        try {
            String name = nameField.getText().trim();
            if (name.isEmpty()) {
                JOptionPane.showMessageDialog(this, "Please enter a service name.", "Input Error", JOptionPane.WARNING_MESSAGE);
                return;
            }
            
            double cost = Double.parseDouble(costField.getText());
            if (cost < 0) {
                JOptionPane.showMessageDialog(this, "Cost must be a positive number.", "Input Error", JOptionPane.WARNING_MESSAGE);
                return;
            }
            
            String freq = (String) freqBox.getSelectedItem();
            LocalDate date = LocalDate.parse(dateField.getText(), DateTimeFormatter.ISO_LOCAL_DATE);
            int priority = priorityBox.getSelectedIndex() + 1; // 1-5
            boolean isEssential = essentialCheckBox.isSelected();

            Subscription sub = new Subscription(name, cost, freq, date, priority, isEssential);
            subsList.add(sub);
            
            // Logic: Is this a trap?
            boolean isTrap = sub.isTrap();
            String verdict;
            if (isEssential) {
                verdict = "ESSENTIAL";
            } else if (isTrap) {
                verdict = "WASTEFUL";
            } else {
                verdict = "Active";
            }
            double futureLoss = sub.getFutureLoss();

            // Add to Table
            tableModel.addRow(new Object[]{
                sub.name, 
                "$" + String.format("%.2f", sub.cost) + " / " + (freq.equals("Monthly") ? "mo" : "yr"),
                sub.getPriorityString(),
                isEssential ? "✓ Yes" : "No",
                sub.getDaysInactive() + " days",
                "$" + String.format("%.2f", futureLoss),
                verdict
            });

            updateTotalWaste();
            
            // PSYCHOLOGICAL ALERT (only for wasteful, non-essential items)
            if (isTrap && !isEssential) {
                String message = "<html><div style='text-align: center;'><b style='color: #e74c3c; font-size: 16px;'>SUNK COST ALERT!</b><br><br>" +
                        "You haven't used <b>" + sub.name + "</b> in " + sub.getDaysInactive() + " days.<br>" +
                        "Your brain wants to keep it because you already paid for past months.<br><br>" +
                        "<b>Ignore the past.</b> If you keep this, you lose <b style='color: #e74c3c;'>$" + String.format("%.2f", futureLoss) + "</b> next year.<br>" +
                        "Cancel now to gain that money back.</div></html>";
                
                JOptionPane.showMessageDialog(this, message, "RationalWallet Intervention", JOptionPane.WARNING_MESSAGE);
            }

            // Clear inputs
            nameField.setText("");
            costField.setText("");
            dateField.setText(LocalDate.now().toString());
            priorityBox.setSelectedIndex(1);
            essentialCheckBox.setSelected(false);
            
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this, "Cost must be a valid number.", "Input Error", JOptionPane.ERROR_MESSAGE);
        } catch (DateTimeParseException ex) {
            JOptionPane.showMessageDialog(this, "Date must be in YYYY-MM-DD format.", "Input Error", JOptionPane.ERROR_MESSAGE);
        } catch (Exception ex) {
            JOptionPane.showMessageDialog(this, "An error occurred: " + ex.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
        }
    }

    private void updateTotalWaste() {
        double total = 0;
        for (Subscription s : subsList) {
            if (s.isTrap() && !s.isEssential) {
                total += s.getFutureLoss();
            }
        }
        totalWasteLabel.setText("Total Future Savings Possible: $" + String.format("%.2f", total));
        totalWasteLabel.setForeground(total > 0 ? WARNING_COLOR : PRIMARY_COLOR);
    }
}
