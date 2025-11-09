import { storage } from './storage';
import { format } from 'date-fns';

export async function seedDatabase() {
  try {
    // Check if users already exist
    const existingUsers = await storage.getAllUsers();
    if (existingUsers.length > 0) {
      console.log('Database already seeded, skipping...');
      return;
    }

    console.log('Seeding database...');

    // Create settings
    await storage.updateSettings({
      pfPercent: '12',
      professionalTax: 200
    });

    // Create users sequentially to ensure correct serial numbers
    const users = [];
    
    users.push(await storage.createUser({
      name: 'Rajesh Kumar',
      email: 'admin@workzen.com',
      password: 'admin123',
      role: 'admin',
      department: 'Executive Management',
      mobile: '+91 98234 56701',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Board of Directors',
      location: 'Mumbai, Maharashtra',
      yearOfJoining: 2018,
      basicSalary: 85000,
      hra: 21250,
      otherEarnings: 5300,
      annualLeave: 18,
      sickLeave: 10
    }));
    
    users.push(await storage.createUser({
      name: 'Priya Sharma',
      email: 'hr@workzen.com',
      password: 'hr123',
      role: 'hr',
      department: 'Human Resources',
      mobile: '+91 99876 54320',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Rajesh Kumar',
      location: 'Bangalore, Karnataka',
      yearOfJoining: 2019,
      basicSalary: 62000,
      hra: 15500,
      otherEarnings: 3100,
      annualLeave: 15,
      sickLeave: 8
    }));
    
    users.push(await storage.createUser({
      name: 'Amit Patel',
      email: 'payroll@workzen.com',
      password: 'payroll123',
      role: 'payroll',
      department: 'Finance & Accounts',
      mobile: '+91 97654 32109',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Rajesh Kumar',
      location: 'Pune, Maharashtra',
      yearOfJoining: 2020,
      basicSalary: 58000,
      hra: 14500,
      otherEarnings: 2900,
      annualLeave: 15,
      sickLeave: 8
    }));
    
    users.push(await storage.createUser({
      name: 'Arjun Deshmukh',
      email: 'john@workzen.com',
      password: 'employee123',
      role: 'employee',
      department: 'Software Development',
      mobile: '+91 98123 45678',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Priya Sharma',
      location: 'Hyderabad, Telangana',
      yearOfJoining: 2021,
      basicSalary: 55000,
      hra: 13750,
      otherEarnings: 2750,
      annualLeave: 14,
      sickLeave: 7
    }));
    
    users.push(await storage.createUser({
      name: 'Sneha Iyer',
      email: 'jane@workzen.com',
      password: 'employee123',
      role: 'employee',
      department: 'Digital Marketing',
      mobile: '+91 96543 21087',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Priya Sharma',
      location: 'Chennai, Tamil Nadu',
      yearOfJoining: 2022,
      basicSalary: 48500,
      hra: 12125,
      otherEarnings: 2425,
      annualLeave: 12,
      sickLeave: 6
    }));
    
    users.push(await storage.createUser({
      name: 'Vikram Singh',
      email: 'mike@workzen.com',
      password: 'employee123',
      role: 'employee',
      department: 'Sales & Business Development',
      mobile: '+91 94321 87650',
      company: 'WorkZen Technologies Pvt Ltd',
      manager: 'Priya Sharma',
      location: 'Noida, Uttar Pradesh',
      yearOfJoining: 2023,
      basicSalary: 51000,
      hra: 12750,
      otherEarnings: 2550,
      annualLeave: 12,
      sickLeave: 6
    }));

    // Create sample attendance for the last 7 days (excluding today)
    // Users must manually check in for today using the Check In button
    const today = new Date();
    for (let i = 1; i < 8; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      
      for (const user of users) {
        // Add variability to check-in times (8:30 AM to 9:45 AM)
        const checkInMinutes = Math.floor(Math.random() * 75) + 510; // 510 = 8:30 AM in minutes
        const checkInHours = Math.floor(checkInMinutes / 60);
        const checkInMins = checkInMinutes % 60;
        const checkInTime = `${checkInHours.toString().padStart(2, '0')}:${checkInMins.toString().padStart(2, '0')}`;
        
        // Add variability to check-out times (5:00 PM to 7:15 PM)
        const checkOutMinutes = Math.floor(Math.random() * 135) + 1020; // 1020 = 5:00 PM in minutes
        const checkOutHours = Math.floor(checkOutMinutes / 60);
        const checkOutMins = checkOutMinutes % 60;
        const checkOutTime = `${checkOutHours.toString().padStart(2, '0')}:${checkOutMins.toString().padStart(2, '0')}`;
        
        await storage.createAttendance({
          userId: user.id,
          date: dateStr,
          inTime: checkInTime,
          outTime: checkOutTime,
          status: 'Present'
        });
      }
    }

    // Create sample leave requests with varied dates
    const currentYear = new Date().getFullYear();
    const currentMonthNum = new Date().getMonth();
    
    await storage.createLeave({
      userId: users[3].id,
      type: 'Annual',
      startDate: format(new Date(currentYear, currentMonthNum, 18), 'yyyy-MM-dd'),
      endDate: format(new Date(currentYear, currentMonthNum, 20), 'yyyy-MM-dd'),
      reason: 'Family vacation to Goa',
      status: 'Approved'
    });

    await storage.createLeave({
      userId: users[4].id,
      type: 'Sick',
      startDate: format(new Date(currentYear, currentMonthNum, 12), 'yyyy-MM-dd'),
      endDate: format(new Date(currentYear, currentMonthNum, 13), 'yyyy-MM-dd'),
      reason: 'Doctor consultation and medical tests',
      status: 'Pending'
    });
    
    await storage.createLeave({
      userId: users[5].id,
      type: 'Annual',
      startDate: format(new Date(currentYear, currentMonthNum, 25), 'yyyy-MM-dd'),
      endDate: format(new Date(currentYear, currentMonthNum, 27), 'yyyy-MM-dd'),
      reason: 'Personal work - wedding to attend',
      status: 'Approved'
    });

    // Create a sample payrun
    const currentMonth = format(new Date(), 'yyyy-MM');
    const settingsData = await storage.getSettings();
    const allUsers = await storage.getAllUsers();
    
    if (settingsData) {
      const items = allUsers.map(user => {
        const gross = user.basicSalary + user.hra + user.otherEarnings;
        const pf = (user.basicSalary * parseFloat(settingsData.pfPercent)) / 100;
        const deductions = pf + settingsData.professionalTax;
        const net = gross - deductions;
        
        return {
          userId: user.id,
          gross,
          deductions: Math.round(deductions),
          net: Math.round(net)
        };
      });
      
      const totalPayroll = items.reduce((sum, item) => sum + item.net, 0);
      
      await storage.createPayrun({
        month: currentMonth,
        generatedBy: users[0].id,
        totalPayroll,
        items
      });
    }

    console.log('Database seeded successfully!');
    console.log('Login credentials:');
    console.log('- Admin (Rajesh Kumar): admin@workzen.com / admin123');
    console.log('- HR (Priya Sharma): hr@workzen.com / hr123');
    console.log('- Payroll (Amit Patel): payroll@workzen.com / payroll123');
    console.log('- Employee (Arjun Deshmukh): john@workzen.com / employee123');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}
