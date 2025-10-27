class UserManager {
    constructor() {
        this.apiUrl = '/api/users';
        this.currentEditId = null;
        this.initializeElements();
        this.attachEventListeners();
        this.loadUsers();
    }

    initializeElements() {
        this.form = document.getElementById('user-form');
        this.formTitle = document.getElementById('form-title');
        this.submitBtn = document.getElementById('submit-btn');
        this.cancelBtn = document.getElementById('cancel-btn');
        this.userIdInput = document.getElementById('user-id');
        this.nameInput = document.getElementById('name');
        this.emailInput = document.getElementById('email');
        this.ageInput = document.getElementById('age');
        this.usersTable = document.getElementById('users-table');
        this.usersTbody = document.getElementById('users-tbody');
        this.loading = document.getElementById('loading');
        this.errorMessage = document.getElementById('error-message');
        this.noUsers = document.getElementById('no-users');
    }

    attachEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.cancelBtn.addEventListener('click', () => this.cancelEdit());
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const userData = {
            name: this.nameInput.value.trim(),
            email: this.emailInput.value.trim(),
            age: this.ageInput.value ? parseInt(this.ageInput.value) : null
        };

        try {
            if (this.currentEditId) {
                await this.updateUser(this.currentEditId, userData);
            } else {
                await this.createUser(userData);
            }
            this.resetForm();
            this.loadUsers();
        } catch (error) {
            this.showError(error.message);
        }
    }

    async createUser(userData) {
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to create user');
        }

        this.showSuccess('User created successfully!');
    }

    async updateUser(id, userData) {
        const response = await fetch(`${this.apiUrl}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update user');
        }

        this.showSuccess('User updated successfully!');
    }

    async deleteUser(id) {
        if (!confirm('Are you sure you want to delete this user?')) {
            return;
        }

        try {
            const response = await fetch(`${this.apiUrl}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to delete user');
            }

            this.showSuccess('User deleted successfully!');
            this.loadUsers();
        } catch (error) {
            this.showError(error.message);
        }
    }

    async loadUsers() {
        try {
            this.showLoading();
            const response = await fetch(this.apiUrl);
            
            if (!response.ok) {
                throw new Error('Failed to load users');
            }

            const users = await response.json();
            this.displayUsers(users);
        } catch (error) {
            this.showError(error.message);
        }
    }

    displayUsers(users) {
        this.hideLoading();
        
        if (users.length === 0) {
            this.usersTable.style.display = 'none';
            this.noUsers.style.display = 'block';
            return;
        }

        this.noUsers.style.display = 'none';
        this.usersTable.style.display = 'table';
        
        this.usersTbody.innerHTML = users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${this.escapeHtml(user.name)}</td>
                <td>${this.escapeHtml(user.email)}</td>
                <td>${user.age || 'N/A'}</td>
                <td>${new Date(user.created_at).toLocaleDateString()}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="userManager.editUser(${user.id})">
                        Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="userManager.deleteUser(${user.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');
    }

    async editUser(id) {
        try {
            const response = await fetch(`${this.apiUrl}/${id}`);
            
            if (!response.ok) {
                throw new Error('Failed to load user data');
            }

            const user = await response.json();
            this.populateForm(user);
        } catch (error) {
            this.showError(error.message);
        }
    }

    populateForm(user) {
        this.currentEditId = user.id;
        this.userIdInput.value = user.id;
        this.nameInput.value = user.name;
        this.emailInput.value = user.email;
        this.ageInput.value = user.age || '';
        
        this.formTitle.textContent = 'Edit User';
        this.submitBtn.textContent = 'Update User';
        this.cancelBtn.style.display = 'inline-block';
        
        // Scroll to form
        this.form.scrollIntoView({ behavior: 'smooth' });
    }

    cancelEdit() {
        this.resetForm();
    }

    resetForm() {
        this.form.reset();
        this.currentEditId = null;
        this.userIdInput.value = '';
        
        this.formTitle.textContent = 'Add New User';
        this.submitBtn.textContent = 'Add User';
        this.cancelBtn.style.display = 'none';
    }

    showLoading() {
        this.loading.style.display = 'block';
        this.usersTable.style.display = 'none';
        this.noUsers.style.display = 'none';
        this.hideError();
    }

    hideLoading() {
        this.loading.style.display = 'none';
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.style.display = 'block';
        setTimeout(() => this.hideError(), 5000);
    }

    hideError() {
        this.errorMessage.style.display = 'none';
    }

    showSuccess(message) {
        // Create temporary success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success';
        successDiv.textContent = message;
        
        const formSection = document.querySelector('.form-section');
        formSection.insertBefore(successDiv, this.form);
        
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application
const userManager = new UserManager();