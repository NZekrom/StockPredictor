from django.urls import path
from .views import signup, login, verifyPrivilege
from .controller.sector import addSector, fetchSectors
from .controller.industry import addIndustry, fetchIndustries
from .controller.company import addCompany, fetchCompanies, addCompanySectorIndustry, fetchCompanySectorsIndustries, fetchCompanyList, searchCompanies, fetchCompanyDetails
from .controller.note import addNote, fetchNotes
from .controller.watchlist import addTab, fetchTabs, addCompanyToWatchlist, fetchWatchlistCompanies
from .controller.trade import addTradeHistroy, fetchTradeSummary

urlpatterns = [
    path("signup/", signup),
    path("login/", login),
    path("verify-privilege/", verifyPrivilege),

    path("add-sector/", addSector),
    path("fetch-sectors/", fetchSectors),
 
    path("add-industry/", addIndustry),
    path("fetch-industries/", fetchIndustries),
    path("fetch-industries/<int:sector_id>/", fetchIndustries),

    path("add-company/", addCompany),
    path("fetch-companies/", fetchCompanies),
    path("fetch-company-list/", fetchCompanyList),
    path("add-company-sector-industry/", addCompanySectorIndustry),
    path("fetch-company-sectors-industries/<int:company_id>/", fetchCompanySectorsIndustries),
    path("fetch-company-details/<int:company_id>/", fetchCompanyDetails),
    path("search-companies/", searchCompanies),


    path("add-note/", addNote),
    path("fetch-notes/", fetchNotes),

    path("add-tab/", addTab),
    path("fetch-tabs/", fetchTabs),
    path("add-company-watchlist/", addCompanyToWatchlist),
    path("fetch-watchlist-companies/<int:tab_id>/", fetchWatchlistCompanies),

    path("add-trade-histroy/", addTradeHistroy),
    path("fetch-trade-summary/", fetchTradeSummary),
]