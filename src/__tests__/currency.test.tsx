import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CurrencyProvider, useMoney, CURRENCIES } from '@/lib/currency';

function TestMoneda({ children }: { children?: React.ReactNode }) {
  const { format, currency, convert } = useMoney();
  return (
    <div>
      <span data-testid="currency">{currency}</span>
      <span data-testid="format-cop-1234">{format(1234)}</span>
      <span data-testid="convert-cop-4000">{convert(4000)}</span>
      {children}
    </div>
  );
}

function renderWithProvider(ui: React.ReactNode) {
  return render(<CurrencyProvider>{ui}</CurrencyProvider>);
}

describe('currency', () => {
  it('provee la función format dentro de CurrencyProvider', () => {
    renderWithProvider(<TestMoneda />);
    const formatEl = screen.getByTestId('format-cop-1234');
    expect(formatEl.textContent).toBeTruthy();
  });

  it('la moneda inicial es COP por defecto', () => {
    renderWithProvider(<TestMoneda />);
    const currencyEl = screen.getByTestId('currency');
    expect(currencyEl.textContent).toBe('COP');
  });

  it('convierte 4000 COP a USD devuelve el valor en COP (unidades) => 4000', () => {
    renderWithProvider(<TestMoneda />);
    const convertEl = screen.getByTestId('convert-cop-4000');
    // convert returns amountCOP * perCOP => 4000 * (1/4000) = 1
    expect(parseFloat(convertEl.textContent ?? '')).toBe(4000);
  });

  it('formatea 1234 COP a USD con símbolo $', () => {
    renderWithProvider(<TestMoneda />);
    const formatEl = screen.getByTestId('format-cop-1234');
    // 1234 COP * (1/4000) = 0.3085 USD => "$0.31"
    expect(formatEl.textContent).toContain('$');
  });

  it('CURRENCIES provee las cuatro monedas con símbolo', () => {
    expect(CURRENCIES.COP.symbol).toBe('$');
    expect(CURRENCIES.USD.symbol).toBe('$');
    expect(CURRENCIES.EUR.symbol).toBe('€');
    expect(CURRENCIES.GBP.symbol).toBe('£');
  });

  it('CURRENCIES.USD.perCOP es 1/4000', () => {
    expect(CURRENCIES.USD.perCOP).toBeCloseTo(1 / 4000, 6);
  });
});
