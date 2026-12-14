import { describe, it, expect } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import Select from './Select.jsx';

const paises = [
  { value: 'AR', label: 'Argentina' },
  { value: 'UY', label: 'Uruguay' },
  { value: 'IL', label: 'Israel' },
];

const abrir = () => {
  render(<Select id="nac" options={paises} value="" onChange={() => {}} searchable />);
  fireEvent.click(screen.getByRole('combobox'));
  expect(screen.getByRole('listbox')).toBeInTheDocument();
};

describe('Select con buscador', () => {
  it('el teclado del teléfono no cierra la lista (achica el alto y desplaza la página)', () => {
    abrir();
    expect(document.activeElement).toBe(screen.getByRole('textbox'));
    act(() => {
      window.innerHeight = 400;
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('scroll'));
    });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('girar el teléfono o achicar el ancho sí la cierra', () => {
    abrir();
    act(() => {
      window.innerWidth += 200;
      window.dispatchEvent(new Event('resize'));
    });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('se puede buscar y elegir', () => {
    let elegido = null;
    render(<Select id="nac2" options={paises} value="" onChange={(v) => (elegido = v)} searchable />);
    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'isr' } });
    fireEvent.click(screen.getByRole('option', { name: 'Israel' }));
    expect(elegido).toBe('IL');
  });
});
