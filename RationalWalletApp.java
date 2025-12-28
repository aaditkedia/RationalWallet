import javax.swing.SwingUtilities;

public class RationalWalletApp {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            new WalletGUI().setVisible(true);
        });
    }
}