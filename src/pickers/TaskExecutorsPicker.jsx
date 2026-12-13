import React from 'react';
import {
  useTranslations, Autocomplete, useModulesManager, useGraphqlQuery,
} from '@openimis/fe-core';
import { executorLabel, filterExecutors } from './executorOptions';

function TaskExecutorsPicker({
  multiple = true,
  withLabel,
  onChange,
  value,
  readOnly,
  required,
}) {
  const modulesManager = useModulesManager();
  const { formatMessage } = useTranslations('tasksManagement', modulesManager);

  const { isLoading, data, error } = useGraphqlQuery(
    `
    query TaskExecutorsPicker {
      users {
        edges {
          node {
            id
            username
            lastName
          }
        }
      }
    }
  `,
  );

  const executors = data?.users?.edges.map((edge) => edge.node) ?? [];

  const filterOptions = (users, { inputValue }) => filterExecutors(users, inputValue);

  return (
    <Autocomplete
      multiple={multiple}
      required={required}
      isLoading={isLoading}
      error={error}
      label={formatMessage('TaskExecutorsPicker.label')}
      placeholder={formatMessage('TaskExecutorsPicker.placeholder')}
      readOnly={readOnly}
      withLabel={withLabel}
      withPlaceholder={!value?.length}
      options={executors}
      value={value}
      getOptionLabel={executorLabel}
      onChange={(executor) => onChange(executor)}
      filterOptions={filterOptions}
      filterSelectedOptions
      onInputChange={() => {}}
    />
  );
}

export default TaskExecutorsPicker;
