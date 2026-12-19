import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([{ id: 1, title: 'Existing Task' }]),
    })
  );
});

afterEach(() => jest.resetAllMocks());

test('renders initial todos and submits a new task', async () => {
  render(<App />);

  expect(await screen.findByText('Existing Task')).toBeInTheDocument();

  const input = screen.getByPlaceholderText('New task...');
  fireEvent.change(input, { target: { value: 'Write Playwright Tests' } });
  fireEvent.click(screen.getByText('Add'));

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/todos',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ title: 'Write Playwright Tests' }),
      })
    );
  });
});
