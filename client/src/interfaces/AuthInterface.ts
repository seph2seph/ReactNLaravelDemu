export interface UserDetails {
    user: {
        userId: number;
        first_name: string;
        middle_name?: string;
        last_name: string;
        suffix_name?: string;
        gender: {
            genderId: number;
            genderName: string;
        }
        birth_date: string;
        age: number;
        username: string;
    }
    token?: string;
    
} 

export interface LoginCredentialsErrorFields {
    username?: string[];
    password?: string[];
} 