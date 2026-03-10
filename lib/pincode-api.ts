// PIN code API utilities using free Indian postal API

export interface PinCodeData {
  pinCode: string
  district: string
  state: string
  country: string
}

export interface PostalApiResponse {
  Status: string
  Message: string
  PostOffice: Array<{
    Name: string
    Description: string | null
    BranchType: string
    DeliveryStatus: string
    Circle: string
    District: string
    Division: string
    Region: string
    Block: string
    State: string
    Country: string
    Pincode: string
  }>
}

/**
 * Search PIN codes by city/village name using Indian Postal API
 * API Documentation: https://postalpincode.in/Api-Details
 */
export async function searchPinCodeByCity(cityName: string): Promise<PinCodeData[]> {
  if (!cityName || cityName.trim().length < 3) {
    return []
  }

  try {
    const response = await fetch(`https://api.postalpincode.in/postoffice/${encodeURIComponent(cityName.trim())}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: PostalApiResponse[] = await response.json()

    if (!data || data.length === 0 || data[0].Status !== "Success") {
      return []
    }

    const postOffices = data[0].PostOffice || []

    // Remove duplicates and format the data
    const uniquePinCodes = new Map<string, PinCodeData>()

    postOffices.forEach((office) => {
      if (office.Pincode && !uniquePinCodes.has(office.Pincode)) {
        uniquePinCodes.set(office.Pincode, {
          pinCode: office.Pincode,
          district: office.District,
          state: office.State,
          country: office.Country,
        })
      }
    })

    return Array.from(uniquePinCodes.values())
  } catch (error) {
    console.error("Error fetching PIN codes:", error)
    return []
  }
}

/**
 * Get location details by PIN code using Indian Postal API
 */
export async function getLocationByPinCode(pinCode: string): Promise<PinCodeData | null> {
  if (!pinCode || !/^\d{6}$/.test(pinCode)) {
    return null
  }

  try {
    const response = await fetch(`https://api.postalpincode.in/pincode/${pinCode}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: PostalApiResponse[] = await response.json()

    if (!data || data.length === 0 || data[0].Status !== "Success") {
      return null
    }

    const postOffice = data[0].PostOffice?.[0]

    if (!postOffice) {
      return null
    }

    return {
      pinCode: postOffice.Pincode,
      district: postOffice.District,
      state: postOffice.State,
      country: postOffice.Country,
    }
  } catch (error) {
    console.error("Error fetching location by PIN code:", error)
    return null
  }
}

/**
 * Debounce function to limit API calls
 */
export function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }
}
