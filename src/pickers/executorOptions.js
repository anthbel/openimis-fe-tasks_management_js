// Users come from the API with nullable name fields (e.g. service accounts have no last name).
const text = (value) => (typeof value === 'string' ? value : '');

export const executorLabel = (user) => [text(user?.username), text(user?.lastName)]
  .filter(Boolean).join(' ');

export const filterExecutors = (users, inputValue) => {
  const input = text(inputValue).toLowerCase();
  return (users ?? [])
    .filter((user) => executorLabel(user).toLowerCase().includes(input))
    .filter((user, i, arr) => arr.findIndex((u) => u.id === user.id) === i);
};
