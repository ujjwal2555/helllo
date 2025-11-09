import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Edit, Save, X, Info, DollarSign, Calendar, Clock, TrendingUp, Shield } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface SalaryInfoTabProps {
  employeeId: string;
  canEdit: boolean;
}

export function SalaryInfoTab({ employeeId, canEdit }: SalaryInfoTabProps) {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [monthlyWage, setMonthlyWage] = useState('');
  const [workingDaysPerWeek, setWorkingDaysPerWeek] = useState('');
  const [breakTimeHours, setBreakTimeHours] = useState('');
  const [standardAllowancePercent, setStandardAllowancePercent] = useState('');
  const [performanceBonusPercent, setPerformanceBonusPercent] = useState('');
  const [leaveTravelPercent, setLeaveTravelPercent] = useState('');

  const { data: salaryData, isLoading } = useQuery({
    queryKey: ['/api/users', employeeId, 'salary-components'],
    queryFn: async () => {
      return await apiRequest('GET', `/api/users/${employeeId}/salary-components`);
    },
    enabled: !!employeeId,
  });

  const saveMutation = useMutation({
    mutationFn: (data: any) =>
      apiRequest('POST', `/api/users/${employeeId}/salary-components`, data),
    onSuccess: () => {
      toast({
        title: 'Salary Info Updated',
        description: 'Salary information has been saved successfully',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/users', employeeId, 'salary-components'] });
      setIsEditing(false);
    },
    onError: (error: any) => {
      toast({
        title: 'Update Failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  useEffect(() => {
    if (salaryData) {
      setMonthlyWage(String(salaryData.monthlyWage || ''));
      setWorkingDaysPerWeek(String(salaryData.workingDays || '22'));
      setBreakTimeHours(String(salaryData.breakTime || '1'));
      setStandardAllowancePercent(String(salaryData.standardAllowancePercent || '0'));
      setPerformanceBonusPercent(String(salaryData.performanceBonusPercent || '0'));
      setLeaveTravelPercent(String(salaryData.leaveTravelPercent || '0'));
    } else {
      setMonthlyWage('');
      setWorkingDaysPerWeek('22');
      setBreakTimeHours('1');
      setStandardAllowancePercent('0');
      setPerformanceBonusPercent('0');
      setLeaveTravelPercent('0');
    }
  }, [salaryData]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    if (salaryData) {
      setMonthlyWage(String(salaryData.monthlyWage || ''));
      setWorkingDaysPerWeek(String(salaryData.workingDays || '22'));
      setBreakTimeHours(String(salaryData.breakTime || '1'));
      setStandardAllowancePercent(String(salaryData.standardAllowancePercent || '0'));
      setPerformanceBonusPercent(String(salaryData.performanceBonusPercent || '0'));
      setLeaveTravelPercent(String(salaryData.leaveTravelPercent || '0'));
    }
    setIsEditing(false);
  };

  const handleSave = () => {
    const wage = parseFloat(monthlyWage) || 0;
    const days = parseInt(workingDaysPerWeek) || 22;
    const breakTime = parseFloat(breakTimeHours) || 1;
    const stdAllowancePercent = parseFloat(standardAllowancePercent) || 0;
    const perfBonusPercent = parseFloat(performanceBonusPercent) || 0;
    const ltaPercent = parseFloat(leaveTravelPercent) || 0;

    if (wage <= 0) {
      toast({
        title: 'Validation Error',
        description: 'Monthly wage must be greater than 0',
        variant: 'destructive',
      });
      return;
    }

    const basicSalary = Math.round(wage * 0.5);
    const hra = Math.round(basicSalary * 0.5);
    const standardAllowance = Math.round(wage * (stdAllowancePercent / 100));
    const performanceBonus = Math.round(wage * (perfBonusPercent / 100));
    const lta = Math.round(wage * (ltaPercent / 100));
    
    const pfEmployee = Math.round(wage * 0.06);
    const pfEmployer = Math.round(wage * 0.06);
    
    const fixedAllowance = wage - (basicSalary + hra + standardAllowance + performanceBonus + lta);

    if (fixedAllowance < 0) {
      const totalPercentage = 50 + 25 + stdAllowancePercent + perfBonusPercent + ltaPercent;
      toast({
        title: 'Validation Error',
        description: `Total allowance percentages (${totalPercentage.toFixed(2)}%) exceed 100%. Please reduce the allowance percentages.`,
        variant: 'destructive',
      });
      return;
    }

    const data = {
      monthlyWage: wage,
      yearlyWage: wage * 12,
      workingDays: days,
      workingHours: 8,
      breakTime: breakTime,
      basicSalary: basicSalary,
      basicSalaryPercent: 50.0,
      hra: hra,
      hraPercent: 25.0,
      standardAllowance: standardAllowance,
      standardAllowancePercent: stdAllowancePercent,
      performanceBonus: performanceBonus,
      performanceBonusPercent: perfBonusPercent,
      leaveTravelAllowance: lta,
      leaveTravelPercent: ltaPercent,
      fixedAllowance: fixedAllowance,
      fixedAllowancePercent: (fixedAllowance / wage) * 100,
      pfEmployer: pfEmployer,
      pfEmployerPercent: 6.0,
      pfEmployee: pfEmployee,
      pfEmployeePercent: 6.0,
      professionalTax: 300,
      incomeTax: 0,
      incomeTaxPercent: 0,
    };

    saveMutation.mutate(data);
  };

  const wage = parseFloat(monthlyWage) || 0;
  const stdAllowancePercent = parseFloat(standardAllowancePercent) || 0;
  const perfBonusPercent = parseFloat(performanceBonusPercent) || 0;
  const ltaPercent = parseFloat(leaveTravelPercent) || 0;
  
  const basicSalary = Math.round(wage * 0.5);
  const hra = Math.round(basicSalary * 0.5);
  const standardAllowance = Math.round(wage * (stdAllowancePercent / 100));
  const performanceBonus = Math.round(wage * (perfBonusPercent / 100));
  const lta = Math.round(wage * (ltaPercent / 100));
  const fixedAllowance = wage - (basicSalary + hra + standardAllowance + performanceBonus + lta);
  const isWageTooLow = fixedAllowance < 0;

  const pfEmployee = Math.round(wage * 0.06);
  const pfEmployer = Math.round(wage * 0.06);
  const professionalTax = 300;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-40 bg-muted rounded-md animate-pulse"></div>
        <div className="h-40 bg-muted rounded-md animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Salary Information
              </CardTitle>
              <CardDescription>
                Configure employee salary components and deductions
              </CardDescription>
            </div>
            {canEdit && !isEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleEdit}
                data-testid="button-edit-salary-info"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            )}
            {canEdit && isEditing && (
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancel}
                  data-testid="button-cancel-salary"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={saveMutation.isPending}
                  data-testid="button-save-salary"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saveMutation.isPending ? 'Saving...' : 'Save'}
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="monthlyWage" className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                Monthly Salary (₹)
              </Label>
              <Input
                id="monthlyWage"
                type="number"
                value={monthlyWage}
                onChange={(e) => setMonthlyWage(e.target.value)}
                disabled={!isEditing}
                placeholder="Enter monthly salary"
                data-testid="input-monthly-wage"
                className={isWageTooLow && wage > 0 ? 'border-red-500' : ''}
              />
              {isWageTooLow && wage > 0 && (
                <p className="text-xs text-red-500">
                  Total allowance percentages exceed 100%. Reduce allowance percentages.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                Yearly Salary (₹)
              </Label>
              <div className="text-2xl font-bold" data-testid="text-yearly-wage">
                ₹{(wage * 12).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Auto-calculated (Monthly × 12)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="workingDays" className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                Working Days (per month)
              </Label>
              <Input
                id="workingDays"
                type="number"
                value={workingDaysPerWeek}
                onChange={(e) => setWorkingDaysPerWeek(e.target.value)}
                disabled={!isEditing}
                placeholder="22"
                data-testid="input-working-days"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="breakTime" className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                Break Time (hrs)
              </Label>
              <Input
                id="breakTime"
                type="number"
                step="0.5"
                value={breakTimeHours}
                onChange={(e) => setBreakTimeHours(e.target.value)}
                disabled={!isEditing}
                placeholder="1"
                data-testid="input-break-time"
              />
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-semibold mb-4">Allowance Percentages</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="standardAllowancePercent">
                  Standard Allowance (%)
                </Label>
                <Input
                  id="standardAllowancePercent"
                  type="number"
                  step="0.01"
                  value={standardAllowancePercent}
                  onChange={(e) => setStandardAllowancePercent(e.target.value)}
                  disabled={!isEditing}
                  placeholder="0.00"
                  data-testid="input-standard-allowance-percent"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="performanceBonusPercent">
                  Performance Allowance (%)
                </Label>
                <Input
                  id="performanceBonusPercent"
                  type="number"
                  step="0.01"
                  value={performanceBonusPercent}
                  onChange={(e) => setPerformanceBonusPercent(e.target.value)}
                  disabled={!isEditing}
                  placeholder="0.00"
                  data-testid="input-performance-bonus-percent"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="leaveTravelPercent">
                  Leave Travel Allowance (%)
                </Label>
                <Input
                  id="leaveTravelPercent"
                  type="number"
                  step="0.01"
                  value={leaveTravelPercent}
                  onChange={(e) => setLeaveTravelPercent(e.target.value)}
                  disabled={!isEditing}
                  placeholder="0.00"
                  data-testid="input-leave-travel-percent"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Salary Components</CardTitle>
          <CardDescription>
            Breakdown of earnings based on monthly salary
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Component</TableHead>
                  <TableHead className="text-right">Amount (₹/month)</TableHead>
                  <TableHead className="text-right">Percentage (%)</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow data-testid="row-basic-salary">
                  <TableCell className="font-medium">Basic Salary</TableCell>
                  <TableCell className="text-right font-semibold">
                    ₹{basicSalary.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">50.00%</TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>50% of monthly salary</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>

                <TableRow data-testid="row-hra">
                  <TableCell className="font-medium">House Rent Allowance (HRA)</TableCell>
                  <TableCell className="text-right font-semibold">
                    ₹{hra.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">25.00%</TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>50% of basic salary (25% of monthly salary)</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>

                <TableRow data-testid="row-standard-allowance">
                  <TableCell className="font-medium">Standard Allowance</TableCell>
                  <TableCell className="text-right font-semibold">
                    ₹{standardAllowance.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {stdAllowancePercent.toFixed(2)}%
                  </TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Configurable % of monthly salary</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>

                <TableRow data-testid="row-performance-bonus">
                  <TableCell className="font-medium">Performance Allowance</TableCell>
                  <TableCell className="text-right font-semibold">
                    ₹{performanceBonus.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">{perfBonusPercent.toFixed(2)}%</TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Configurable % of monthly salary</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>

                <TableRow data-testid="row-lta">
                  <TableCell className="font-medium">Leave Travel Allowance (LTA)</TableCell>
                  <TableCell className="text-right font-semibold">
                    ₹{lta.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">{ltaPercent.toFixed(2)}%</TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Configurable % of monthly salary</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>

                <TableRow data-testid="row-fixed-allowance" className={isWageTooLow ? 'bg-red-50 dark:bg-red-950/30' : ''}>
                  <TableCell className="font-medium">Fixed Allowance</TableCell>
                  <TableCell className={`text-right font-semibold ${isWageTooLow ? 'text-red-600 dark:text-red-400' : ''}`}>
                    ₹{fixedAllowance.toLocaleString()}
                    {isWageTooLow && ' (Negative!)'}
                  </TableCell>
                  <TableCell className={`text-right ${isWageTooLow ? 'text-red-600 dark:text-red-400' : ''}`}>
                    {wage > 0 ? ((fixedAllowance / wage) * 100).toFixed(2) : '0.00'}%
                  </TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className={`w-4 h-4 ${isWageTooLow ? 'text-red-500' : 'text-muted-foreground'}`} />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Monthly salary minus all other allowances</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>

                <TableRow className="bg-accent/50">
                  <TableCell className="font-bold">Total Monthly Salary</TableCell>
                  <TableCell className="text-right font-bold text-lg">
                    ₹{wage.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-bold">100.00%</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Provident Fund (PF) Contribution
            </CardTitle>
            <CardDescription>
              Employee and employer contributions (6% each of monthly salary)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/30 rounded-md border border-blue-200 dark:border-blue-900">
                <div>
                  <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">Employee PF</p>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                    ₹{pfEmployee.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">6% of Monthly Salary</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">6.00%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-950/30 rounded-md border border-green-200 dark:border-green-900">
                <div>
                  <p className="text-sm text-green-600 dark:text-green-400 mb-1">Employer PF</p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                    ₹{pfEmployer.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">6% of Monthly Salary</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">6.00%</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Total PF contribution: 12% of monthly salary (6% employee + 6% employer)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tax Deductions</CardTitle>
            <CardDescription>
              Monthly tax deductions from salary
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-amber-50 dark:bg-amber-950/30 rounded-md border border-amber-200 dark:border-amber-900">
                <div>
                  <p className="text-sm text-amber-600 dark:text-amber-400 mb-1">Professional Tax</p>
                  <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
                    ₹{professionalTax.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Fixed monthly deduction</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Professional Tax is deducted from Gross Salary as per state regulations
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {!salaryData && !isEditing && canEdit && (
        <Card className="border-dashed">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground mb-4">
              No salary information configured for this employee
            </p>
            <Button onClick={handleEdit} data-testid="button-add-salary-info">
              <DollarSign className="w-4 h-4 mr-2" />
              Add Salary Information
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
