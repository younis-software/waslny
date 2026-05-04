# Read the file
$filePath = "c:\Users\mjeba\Downloads\Gas_backup version\Frontend\Gas\admin-professional-dashboard.html"
$content = Get-Content $filePath -Raw

# Replace pattern for Orders table - add delete button after edit button
$pattern = '(<button class="action-btn" onclick="openStatusModal\(''\${order._id}''\)"><i class="fas fa-edit"></i></button>)(\s*</div>\s*</td>\s*</tr>)'
$replacement = '$1<button class="action-btn danger" onclick="deleteOrder(''${order._id}'')"><i class="fas fa-trash"></i></button>$2'
$content = $content -replace $pattern, $replacement

# Replace pattern for Vendors table - add delete button after edit button
$pattern2 = '(<button class="action-btn" onclick="editVendor\(''\${vendor._id}''\)"><i class="fas fa-edit"></i></button>)(\s*</div>\s*</td>\s*</tr>)'
$replacement2 = '$1<button class="action-btn danger" onclick="deleteVendor(''${vendor._id}'')"><i class="fas fa-trash"></i></button>$2'
$content = $content -replace $pattern2, $replacement2

# Replace pattern for Customers table - add delete button after edit button
$pattern3 = '(<button class="action-btn" onclick="editCustomer\(''\${customer._id}''\)"><i class="fas fa-edit"></i></button>)(\s*</div>\s*</td>\s*</tr>)'
$replacement3 = '$1<button class="action-btn danger" onclick="deleteCustomer(''${customer._id}'')"><i class="fas fa-trash"></i></button>$2'
$content = $content -replace $pattern3, $replacement3

# Write the file back
Set-Content $filePath -Value $content -NoNewline

Write-Host "Done! Delete buttons added to tables."
