import * as React from 'react';
import expect from 'expect';
import { render, screen } from '@testing-library/react';
import { ResourceContextProvider, testDataProvider } from 'ra-core';

import { AdminContext } from '../AdminContext';
import { SimpleForm } from '../form';
import { SelectArrayInput } from './SelectArrayInput';

describe('<SelectArrayInput emptyText />', () => {
    it('should render emptyText when no choice is selected', () => {
        render(
            <AdminContext dataProvider={testDataProvider()}>
                <ResourceContextProvider value="posts">
                    <SimpleForm onSubmit={jest.fn()}>
                        <SelectArrayInput
                            source="categories"
                            choices={[
                                { id: 'programming', name: 'Programming' },
                                { id: 'lifestyle', name: 'Lifestyle' },
                            ]}
                            emptyText={<i>All Categories</i>}
                        />
                    </SimpleForm>
                </ResourceContextProvider>
            </AdminContext>
        );

        expect(screen.getByText('All Categories')).not.toBeNull();
    });
});
